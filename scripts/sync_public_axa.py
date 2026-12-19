#!/usr/bin/env python3
"""Cloud-safe daily sync for public/axa-ilas/initial_data.js (runs in GitHub Actions)."""

from __future__ import annotations

import datetime as dt
import json
import re
import sys
import tempfile
import time
from pathlib import Path

SCRIPTS_DIR = Path(__file__).resolve().parent
SITE_ROOT = SCRIPTS_DIR.parent
PUBLIC_ILAS = SITE_ROOT / "public" / "axa-ilas"
sys.path.insert(0, str(SCRIPTS_DIR))

from axa_client_public import AXADataClient, BENCHMARK_TICKERS, GLOBAL_TICKERS  # noqa: E402

PREWARM_PLANS = ["RP6W", "PU2W", "OR2W", "RP3W", "APEX", "APES"]


def pick_diverse_representatives(funds: list[dict], limit: int = 24) -> list[dict]:
    active = [f for f in funds if f.get("is_active") and f.get("nav")]
    picked: list[dict] = []
    seen_ids: set[str] = set()

    def add_fund(f: dict) -> None:
        if f["fund_id"] not in seen_ids and len(picked) < limit:
            picked.append(f)
            seen_ids.add(f["fund_id"])

    high_div = [f for f in active if (f.get("div_yield_12m") or 0) >= 4.0 and f.get("ccy") in ("USD", "HKD")]
    high_div.sort(key=lambda x: (x.get("ccy") != "USD", -(x.get("div_yield_12m") or 0)))
    seen_mgrs: set[str] = set()
    div_quota = max(4, limit // 2)
    for f in high_div:
        if len(picked) >= div_quota:
            break
        key_m = f"{f.get('manager_en')}:{f.get('sector_code')}"
        if key_m in seen_mgrs:
            continue
        add_fund(f)
        seen_mgrs.add(key_m)
    for f in high_div:
        if len(picked) >= div_quota:
            break
        add_fund(f)

    target_sectors = [
        "tech", "us_eq", "global_eq", "real_assets", "apac_em", "europe", "multi", "cash",
        "tech", "us_eq", "real_assets", "global_eq", "apac_em", "bond",
    ]
    tier1_houses = (
        "BlackRock", "J.P. Morgan", "Fidelity", "AllianceBernstein", "Allianz",
        "Schroders", "Franklin", "First Sentier", "Goldman", "PIMCO", "AXA IM", "Amundi",
    )
    for sec in target_sectors:
        if len(picked) >= limit:
            break
        cands = [f for f in active if f["sector_code"] == sec and f["fund_id"] not in seen_ids]
        cands.sort(key=lambda x: (
            x.get("ccy") != "USD",
            (x.get("div_yield_12m") or 0) > 0 if sec in ("tech", "us_eq", "global_eq", "real_assets", "apac_em") else False,
            not any(h in (x.get("manager_en") or "") for h in tier1_houses),
            x["fund_id"],
        ))
        if cands:
            add_fund(cands[0])

    for f in active:
        if len(picked) >= limit:
            break
        add_fund(f)
    return picked


def main() -> None:
    t0 = time.time()
    with tempfile.TemporaryDirectory(prefix="axa_cloud_sync_") as tmp_dir:
        client = AXADataClient(Path(tmp_dir))

        print("1/5 Fetching AXA HK plans & official Dividend Payout Summary...")
        plans = client.get_plans(force=True)
        div_data = client.get_official_dividends(force=True)
        print(f"    -> {len(plans)} plans; {div_data.get('entries_count', 0)} dividend options (as of {div_data.get('as_of')}).")

        print("2/5 Fetching Yahoo Finance global markets & 1Y histories...")
        market = client.get_global_market(force=True)
        market_histories: dict[str, dict] = {}
        bench_symbols = list(dict.fromkeys([x["symbol"] for x in GLOBAL_TICKERS] + [x["symbol"] for x in BENCHMARK_TICKERS]))
        for sym in bench_symbols:
            try:
                market_histories[f"{sym}:1y"] = client.get_market_history(sym, range_str="1y", force=False)
            except Exception as exc:
                print(f"    -> Yahoo history {sym} warning: {exc}")

        print("3/5 Fetching flagship AXA plans...")
        plans_funds: dict[str, list[dict]] = {}
        plan_counts: dict[str, dict[str, int]] = {}
        for pid in PREWARM_PLANS:
            try:
                funds = client.get_plan_funds(pid, force=True)
                plans_funds[pid] = funds
                plan_counts[pid] = {"total": len(funds), "active": sum(1 for f in funds if f.get("is_active"))}
                print(f"    -> {pid}: {len(funds)} total ({plan_counts[pid]['active']} active)")
            except Exception as exc:
                print(f"    -> {pid} warning: {exc}")

        for p in plans:
            c = plan_counts.get(p["plan_id"])
            if c:
                p["fund_count"] = c["total"]
                p["active_count"] = c["active"]

        print("4/5 Pre-warming 1Y daily NAV + Total-Return histories...")
        histories: dict[str, dict] = {}
        for pid, limit in [("RP6W", 28), ("PU2W", 14), ("OR2W", 8), ("RP3W", 10)]:
            reps = pick_diverse_representatives(plans_funds.get(pid, []), limit=limit)
            for fund in reps:
                fid = fund["fund_id"]
                try:
                    hist = client.get_fund_history(pid, fid, years=1, force=True, fund_meta=fund)
                    histories[f"{pid}:{fid}"] = hist
                    fund["metrics"] = hist["metrics"]
                    fund["factors"] = hist["metrics"]["factors"]
                except Exception as exc:
                    print(f"    -> {pid}:{fid} skipped: {exc}")

        snapshot = {
            "generated_at": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "default_plan": "RP6W",
            "plans": plans,
            "plans_funds": plans_funds,
            "histories": histories,
            "market": market,
            "market_histories": market_histories,
            "dividend_summary": {
                "as_of": div_data.get("as_of", ""),
                "source_url": div_data.get("source_url", ""),
                "entries_count": div_data.get("entries_count", 0),
                "total_payout_rows": div_data.get("total_payout_rows", 0),
            },
            "verification": {
                "polaris_count": plan_counts.get("RP6W", {}).get("total", 0),
                "pulsar2_count": plan_counts.get("PU2W", {}).get("total", 0),
                "orion2_count": plan_counts.get("OR2W", {}).get("total", 0),
                "signature3_count": plan_counts.get("RP3W", {}).get("total", 0),
                "total_plans": len(plans),
                "prewarmed_histories": len(histories),
            },
        }

        PUBLIC_ILAS.mkdir(parents=True, exist_ok=True)
        js_path = PUBLIC_ILAS / "initial_data.js"
        js_path.write_text(
            "window.__AXA_INITIAL_DATA__ = " + json.dumps(snapshot, ensure_ascii=False) + ";\n",
            encoding="utf-8",
        )

        idx_path = PUBLIC_ILAS / "index.html"
        if idx_path.exists():
            ver = dt.datetime.now().strftime("%Y%m%d%H%M")
            html_txt = idx_path.read_text(encoding="utf-8")
            html_txt = re.sub(
                r"(\./(?:initial_data\.js|app\.js|logo\.png|favicon\.png|apple-touch-icon\.png|manifest\.webmanifest))(?:\?v=[0-9]+)?",
                rf"\1?v={ver}",
                html_txt,
            )
            idx_path.write_text(html_txt, encoding="utf-8")

        print(f"5/5 Done in {time.time() - t0:.1f}s -> {js_path}")


if __name__ == "__main__":
    main()
