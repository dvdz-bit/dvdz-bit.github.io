"""AXA Hong Kong ILAS Public Data Client & Quantitative Metrics Engine.

Connects to publicly accessible AXA Hong Kong fund-price web endpoints
(https://www.axa.com.hk/en/fund-prices) and Yahoo Finance public chart API.
Zero third-party dependencies (Python 3 standard library only).
"""

from __future__ import annotations

import concurrent.futures
import datetime as dt
import gzip
import json
import math
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any

AXA_BASE = "https://www.axa.com.hk/fund-prices"
AXA_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
    ),
    "Referer": "https://www.axa.com.hk/en/fund-prices",
    "Accept": "application/json, text/plain, */*",
    "Accept-Encoding": "gzip",
}
YAHOO_HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    "Accept": "application/json, text/plain, */*",
    "Accept-Encoding": "gzip",
}

# Featured flagship AXA Hong Kong ILAS plans prioritized in dropdown order
FEATURED_PLAN_ORDER = [
    "RP6W",  # Polaris Investment Insurance Plan / 星耀投資保險計劃
    "PU2W",  # Pulsar II Investment Insurance Plan / 雋宇II投資保險計劃
    "PUWB",  # Pulsar Investment Insurance Plan / 雋宇投資保險計劃
    "OR2W",  # Orion II Investment Insurance Plan / 盛域II投資保險計劃
    "RP3W",  # Signature III Investment Insurance Plan / 盛名III整付投資保險計劃
    "APEX",  # AXA Apex InvestLife Plan / AXA駿嶺投資保障計劃
    "APES",  # AXA Apex Select InvestLife Plan / AXA駿富投資保障計劃
    "VEWB",  # AXA Vertex Annuity InvestLife Plan / AXA駿峰年金投資保障計劃
]

GLOBAL_TICKERS = [
    {"id": "sp500", "symbol": "^GSPC", "name_sc": "标普 500", "name_tc": "標普 500", "name_en": "S&P 500", "unit": "", "group": "equity"},
    {"id": "ndx", "symbol": "^NDX", "name_sc": "纳斯达克 100", "name_tc": "納斯達克 100", "name_en": "Nasdaq 100", "unit": "", "group": "equity"},
    {"id": "dji", "symbol": "^DJI", "name_sc": "道琼斯工业", "name_tc": "道瓊斯工業", "name_en": "Dow Jones", "unit": "", "group": "equity"},
    {"id": "hsi", "symbol": "^HSI", "name_sc": "恒生指数", "name_tc": "恆生指數", "name_en": "Hang Seng Index", "unit": "", "group": "equity"},
    {"id": "ssec", "symbol": "000001.SS", "name_sc": "上证综指", "name_tc": "上證綜指", "name_en": "SSE Composite", "unit": "", "group": "equity"},
    {"id": "n225", "symbol": "^N225", "name_sc": "日经 225", "name_tc": "日經 225", "name_en": "Nikkei 225", "unit": "", "group": "equity"},
    {"id": "stoxx", "symbol": "^STOXX50E", "name_sc": "欧洲斯托克 50", "name_tc": "歐洲斯托克 50", "name_en": "Euro Stoxx 50", "unit": "", "group": "equity"},
    {"id": "us10y", "symbol": "^TNX", "name_sc": "10年期美债收益率", "name_tc": "10年期美債收益率", "name_en": "US 10Y Treasury Yield", "unit": "%", "group": "rates"},
    {"id": "vix", "symbol": "^VIX", "name_sc": "恐慌指数 VIX", "name_tc": "恐慌指數 VIX", "name_en": "CBOE VIX", "unit": "", "group": "volatility"},
    {"id": "gold", "symbol": "GC=F", "name_sc": "现货黄金 (USD/oz)", "name_tc": "現貨黃金 (USD/oz)", "name_en": "Spot Gold (USD/oz)", "unit": "", "group": "commodity"},
    {"id": "brent", "symbol": "BZ=F", "name_sc": "布伦特原油", "name_tc": "布蘭特原油", "name_en": "Brent Crude Oil", "unit": "", "group": "commodity"},
    {"id": "usdhkd", "symbol": "HKD=X", "name_sc": "美元兑港元", "name_tc": "美元兌港元", "name_en": "USD / HKD", "unit": "", "group": "fx"},
]

BENCHMARK_TICKERS = [
    {"symbol": "^GSPC", "name_sc": "标普 500", "name_tc": "標普 500", "name_en": "S&P 500"},
    {"symbol": "^NDX", "name_sc": "纳斯达克 100", "name_tc": "納斯達克 100", "name_en": "Nasdaq 100"},
    {"symbol": "^HSI", "name_sc": "恒生指数", "name_tc": "恆生指數", "name_en": "Hang Seng Index"},
    {"symbol": "000001.SS", "name_sc": "上证综指", "name_tc": "上證綜指", "name_en": "SSE Composite"},
    {"symbol": "^N225", "name_sc": "日经 225", "name_tc": "日經 225", "name_en": "Nikkei 225"},
    {"symbol": "^STOXX50E", "name_sc": "欧洲斯托克 50", "name_tc": "歐洲斯托克 50", "name_en": "Euro Stoxx 50"},
    {"symbol": "URTH", "name_sc": "MSCI 全球指数 ETF", "name_tc": "MSCI 環球指數 ETF", "name_en": "MSCI World ETF"},
    {"symbol": "GC=F", "name_sc": "现货黄金", "name_tc": "現貨黃金", "name_en": "Spot Gold"},
]

PLAN_NAME_SC_MAP = {
    "RP6W": "星耀投资保险计划",
    "PU2W": "隽宇 II 投资保险计划",
    "PUWB": "隽宇投资保险计划",
    "OR2W": "盛域 II 投资保险计划",
    "RP3W": "盛名 III 整付投资保险计划",
    "APEX": "AXA 骏岭投资保障计划",
    "APES": "AXA 骏富投资保障计划",
    "VEWB": "AXA 骏峰年金投资保障计划",
    "FAMI": "Family First Provider",
    "FLEX": "智诚系列",
    "HNWB": "康利 / 掌握未来退休计划 / 全方位储蓄投资系列",
    "MAST": "「汇才创富」投资计划",
    "NVWB": "隽铭投资保险计划",
    "ORWB": "盛域投资保险计划",
    "PMWB": "盛峰投资保险计划",
    "PAVO": "盛跃投资保险计划",
    "ACWB": "逸禧终身入息计划",
    "RP2W": "盛名 II 整付投资保险计划",
    "RPWB": "盛名整付投资计划",
    "SSWB": "盛名储蓄投资计划",
}

_TC_TO_SC_CHARS = str.maketrans(
    "投資保險計劃雋駿嶺誠匯創銘躍終儲蓄環球亞歐洲美國債券收益派息貨幣市場黃金資源醫療療創創新成長動盪穩健開關閉",
    "投资保险计划隽骏岭诚汇创铭跃终储蓄环球亚欧洲美国债券收益派息货币市场黄金资源医疗疗创创新成长动荡稳健开关闭",
)


def tc_to_sc_plan(plan_id: str, name_tc: str, name_en: str) -> str:
    if plan_id in PLAN_NAME_SC_MAP:
        return PLAN_NAME_SC_MAP[plan_id]
    base = name_tc or name_en
    return base.translate(_TC_TO_SC_CHARS)


MANAGER_PATTERNS = [
    ("AllianceBernstein", "AllianceBernstein (联博)", "AllianceBernstein (聯博)", r"\bAB\b|ALLIANCEBERNSTEIN|聯博"),
    ("Allianz GI", "Allianz GI (安联)", "Allianz GI (安聯)", r"ALLIANZ|安聯"),
    ("BlackRock", "BlackRock (贝莱德)", "BlackRock (貝萊德)", r"BLACKROCK|\bBGF\b|貝萊德"),
    ("Fidelity", "Fidelity (富达)", "Fidelity (富達)", r"FIDELITY|富達"),
    ("Franklin Templeton", "Franklin Templeton (富兰克林)", "Franklin Templeton (富蘭克林)", r"FRANKLIN|TEMPLETON|富蘭克林|鄧普頓"),
    ("J.P. Morgan", "J.P. Morgan (摩根)", "J.P. Morgan (摩根)", r"JPMORGAN|JPM\b|摩根"),
    ("Schroders", "Schroders (施罗德)", "Schroders (施羅德)", r"SCHRODER|施羅德"),
    ("PIMCO", "PIMCO (品浩)", "PIMCO (品浩)", r"PIMCO|品浩"),
    ("AXA IM", "AXA IM (安盛投资)", "AXA IM (安盛投資)", r"\bAXA\b|安盛"),
    ("Barings", "Barings (霸菱)", "Barings (霸菱)", r"BARING|霸菱"),
    ("First Sentier", "First Sentier (首源)", "First Sentier (首源)", r"FIRST\s+SENTIER|FSSA|首源"),
    ("Goldman Sachs", "Goldman Sachs (高盛)", "Goldman Sachs (高盛)", r"GOLDMAN|高盛"),
    ("Invesco", "Invesco (景顺)", "Invesco (景順)", r"INVESCO|景順"),
    ("Pictet", "Pictet (百达)", "Pictet (百達)", r"PICTET|百達"),
    ("PineBridge", "PineBridge (柏瑞)", "PineBridge (柏瑞)", r"PINEBRIDGE|柏瑞"),
    ("Value Partners", "Value Partners (惠理)", "Value Partners (惠理)", r"VALUE\s+PARTNERS|惠理"),
    ("Manulife", "Manulife (宏利)", "Manulife (宏利)", r"MANULIFE|宏利"),
    ("UBS", "UBS (瑞银)", "UBS (瑞銀)", r"\bUBS\b|瑞銀"),
    ("HSBC AM", "HSBC AM (汇丰)", "HSBC AM (匯豐)", r"\bHSBC\b|匯豐"),
    ("Ninety One", "Ninety One (晋达)", "Ninety One (晉達)", r"NINETY\s+ONE|晉達"),
    ("Janus Henderson", "Janus Henderson (骏利亨德森)", "Janus Henderson (駿利亨德森)", r"JANUS|HENDERSON|駿利"),
    ("BNP Paribas", "BNP Paribas (法巴)", "BNP Paribas (法巴)", r"\bBNP\b|法巴"),
    ("Amundi", "Amundi (东方汇理)", "Amundi (東方匯理)", r"AMUNDI|東方匯理"),
    ("Morgan Stanley", "Morgan Stanley (摩根士丹利)", "Morgan Stanley (摩根士丹利)", r"MORGAN\s+STANLEY|摩根士丹利"),
    ("Jupiter", "Jupiter (木星)", "Jupiter (木星)", r"JUPITER|木星"),
    ("MFS", "MFS (马萨诸塞)", "MFS (馬薩諸塞)", r"\bMFS\b"),
    ("Principal", "Principal (信安)", "Principal (信安)", r"PRINCIPAL|信安"),
    ("T. Rowe Price", "T. Rowe Price (普徕仕)", "T. Rowe Price (普徠仕)", r"ROWE\s+PRICE|普徠仕"),
]


def http_get_json(url: str, headers: dict[str, str], timeout: int = 20, retries: int = 3) -> Any:
    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw_bytes = resp.read()
                if resp.headers.get("Content-Encoding", "").lower() == "gzip" or raw_bytes[:2] == b"\x1f\x8b":
                    raw_bytes = gzip.decompress(raw_bytes)
                return json.loads(raw_bytes.decode("utf-8", errors="replace"))
        except Exception as exc:
            last_err = exc
            if attempt < retries - 1:
                time.sleep(0.6 * (attempt + 1))
    raise last_err if last_err else RuntimeError(f"Failed to fetch {url}")


def detect_manager_i18n(name_en: str, name_tc: str) -> dict[str, str]:
    combined = f"{name_en} {name_tc}".upper()
    for label_en, label_sc, label_tc, pattern in MANAGER_PATTERNS:
        if re.search(pattern, combined, re.IGNORECASE):
            return {"en": label_en, "sc": label_sc, "tc": label_tc}
    return {"en": "Global Manager", "sc": "Global Manager (国际资管)", "tc": "Global Manager (國際資管)"}


def detect_manager(name_en: str, name_tc: str) -> str:
    return detect_manager_i18n(name_en, name_tc)["sc"]


def detect_dividend(name_en: str, name_tc: str, div_flag: str = "") -> bool:
    u = f"{name_en} {name_tc}".upper()
    # Explicitly accumulating share classes (unless they also declare MTD / DIS / DIST / 派息)
    has_dis_class = bool(re.search(
        r"\b(MDIS|MDIST|DIS|DIST|MTD|M-DIS|AM2|AM3|AM|AA|A6|A8|A3M|IRD|HMDIS|MTH|MONTHLY|P8%|P6%)\b|派息|每月派息|收息|分派",
        u,
    ))
    if has_dis_class:
        return True
    if re.search(r"\b(A2|ACC|ACCUMULAT)\b|\(C\)|A2\(C\)|累積", u):
        return False
    if div_flag and div_flag.upper() in ("D", "C", "Y"):
        return True
    return False


def _norm_tc_match(s: str) -> str:
    return re.sub(r"[\s\-–—()（）\[\]·\./]+", "", s or "").upper()


def _norm_en_tokens(s: str) -> set[str]:
    s = (s or "").upper()
    s = s.replace("WORLD FUNDS", "WF").replace("GLOBAL INVESTORS FUND", "GI").replace("GLOBAL FUNDS", "GF")
    s = s.replace("HEDGED", "HGD").replace("HED", "HGD").replace("FUND", "").replace("FUNDS", "")
    s = s.replace("CLASS", "").replace("CL", "")
    return {tok for tok in re.findall(r"[A-Z0-9]+", s) if len(tok) > 1 or tok in ("A", "G", "I", "M")}


def classify_return_style(div_yield: float | None, is_dividend: bool) -> str:
    """Classify fund return engine: 'income' (dividend-driven), 'balanced_div', or 'growth' (price/vol-driven)."""
    y = div_yield or 0.0
    if y >= 4.0:
        return "income"
    if y >= 0.5 or is_dividend:
        return "balanced_div"
    return "growth"


def detect_sector(name_en: str, name_tc: str) -> dict[str, str]:
    u = f"{name_en} {name_tc}".upper()
    if re.search(r"MONEY\s+MARKET|LIQUIDITY|CASH|SHORT\s+TERM\s+RESERVE|貨幣市場|現金", u):
        return {"code": "cash", "sc": "货币 / 防守", "tc": "貨幣 / 防守", "en": "Cash / Defensive", "risk": "Low"}
    if re.search(r"BOND|INCOME|CREDIT|FIXED|HIGH\s+YIELD|DEBT|TREASURY|DURATION|債券|收益|高息|定息|信貸", u):
        if re.search(r"MULTI|BALANCED|ALLOCATION|MIXED|DYNAMIC\s+INCOME|多元|平衡|配置", u):
            return {"code": "multi", "sc": "多元平衡", "tc": "多元平衡", "en": "Multi-Asset / Balanced", "risk": "Medium"}
        return {"code": "bond", "sc": "美元债 / 派息收益", "tc": "美元債 / 派息收益", "en": "USD Bonds / Income", "risk": "Low-Med"}
    if re.search(r"MULTI|BALANCED|ALLOCATION|MIXED|ASSET|TARGET|多元|平衡|股債", u):
        return {"code": "multi", "sc": "多元平衡", "tc": "多元平衡", "en": "Multi-Asset / Balanced", "risk": "Medium"}
    if re.search(r"TECH|AI\b|SEMICONDUCTOR|DIGITAL|INNOVAT|ROBOT|CYBER|BIOTECH|HEALTH|科技|人工智能|醫療|健康|創新", u):
        return {"code": "tech", "sc": "科技 / 主题成长", "tc": "科技 / 主題成長", "en": "Tech / Thematic Growth", "risk": "High"}
    if re.search(r"\bUS\b|U\.S\.|AMERICA|NORTH\s+AMERICA|NASDAQ|美國|北美", u):
        return {"code": "us_eq", "sc": "美股核心", "tc": "美股核心", "en": "US Core Equity", "risk": "Med-High"}
    if re.search(r"CHINA|HONG\s+KONG|GREATER\s+CHINA|ASIA|INDIA|JAPAN|ASEAN|EMERGING|中國|大中華|香港|亞太|亞洲|印度|日本|新興", u):
        return {"code": "apac_em", "sc": "亚太 / 大中华 / 新兴", "tc": "亞太 / 大中華 / 新興", "en": "APAC / Greater China / EM", "risk": "High"}
    if re.search(r"GOLD|MINING|ENERGY|COMMODIT|NATURAL\s+RES|REAL\s+ESTATE|REIT|INFRA|黃金|能源|資源|房地產|基建", u):
        return {"code": "real_assets", "sc": "黄金 / 资源 / 实物", "tc": "黃金 / 資源 / 實物", "en": "Gold / Commodities / Real Assets", "risk": "High"}
    if re.search(r"EUROPE|EURO|UK\b|歐洲|英國", u):
        return {"code": "europe", "sc": "欧洲股票", "tc": "歐洲股票", "en": "Europe Equity", "risk": "Med-High"}
    return {"code": "global_eq", "sc": "环球股票", "tc": "環球股票", "en": "Global Equity", "risk": "Med-High"}


def compute_quant_metrics(
    series: list[dict[str, Any]],
    sector_code: str,
    is_dividend: bool,
    manager: str,
    rf_annual: float = 0.0425,
    dividends: list[dict[str, Any]] | None = None,
    div_meta: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Compute true Price & Dividend-Reinvested Total Return, Vol, MDD, Sharpe, and 5D factor scores."""
    pts = []
    for row in series:
        d = row.get("date") or row.get("DISPLAY_DATE") or ""
        p = row.get("price")
        if p is None:
            p = row.get("NAV") or row.get("BID_PRICE") or row.get("OFFER_PRICE")
        try:
            pf = float(p)
        except (TypeError, ValueError):
            continue
        if pf > 0 and d:
            norm_d = d.replace("/", "-")
            pts.append((norm_d, pf))

    pts.sort(key=lambda x: x[0])
    # Deduplicate by date keeping last
    dedup: dict[str, float] = {}
    for d, p in pts:
        dedup[d] = p
    ordered = sorted(dedup.items(), key=lambda x: x[0])
    # Clean obvious single-day data-entry decimal spikes (e.g., 1634.9 -> 164.349 -> 1712.67)
    outliers_cleaned = 0
    if len(ordered) >= 3:
        cleaned = [ordered[0]]
        for i in range(1, len(ordered) - 1):
            p_prev = cleaned[-1][1]
            p_curr = ordered[i][1]
            p_next = ordered[i + 1][1]
            jump_in = abs(p_curr / p_prev - 1.0)
            revert_ratio = abs(p_next / p_prev - 1.0)
            if jump_in > 0.40 and revert_ratio < 0.25:
                outliers_cleaned += 1
                continue
            cleaned.append(ordered[i])
        cleaned.append(ordered[-1])
        ordered = cleaned

    if len(ordered) < 2:
        return {
            "points_count": len(ordered),
            "outliers_cleaned": outliers_cleaned,
            "ret_30d": None,
            "ret_90d": None,
            "ret_6m": None,
            "ret_ytd": None,
            "ret_1y": None,
            "ret_1y_price": None,
            "ret_1y_div": None,
            "ret_1y_total": None,
            "ret_ytd_price": None,
            "ret_6m_price": None,
            "div_yield_12m": None,
            "div_12m_sum": 0.0,
            "div_payouts_12m": 0,
            "div_freq": "none",
            "div_as_of": "",
            "return_style": classify_return_style(None, is_dividend),
            "ann_return": None,
            "ann_vol": None,
            "max_dd": None,
            "price_max_dd": None,
            "sharpe": None,
            "yearly_returns": {},
            "quadrant": "watch",
            "factors": default_heuristic_factors(sector_code, is_dividend, manager),
            "verified_history": False,
        }

    # Build Dividend-Reinvested Total Return Index alongside raw Price series
    payouts_sorted = sorted(
        [
            {"date": str(x["date"]).replace("/", "-"), "amount": float(x["amount"])}
            for x in (dividends or [])
            if x.get("date") and float(x.get("amount") or 0) > 0
        ],
        key=lambda x: x["date"],
    )
    first_date_str = ordered[0][0]
    tr_ordered: list[tuple[str, float]] = []
    enriched_series: list[dict[str, Any]] = []
    units = 1.0
    cum_div_cash = 0.0
    p_idx = 0
    # Skip payouts on or before holding start date
    while p_idx < len(payouts_sorted) and payouts_sorted[p_idx]["date"] <= first_date_str:
        p_idx += 1

    for d, p in ordered:
        day_div = 0.0
        while p_idx < len(payouts_sorted) and payouts_sorted[p_idx]["date"] <= d:
            amt = payouts_sorted[p_idx]["amount"]
            day_div += amt
            cum_div_cash += amt
            if p > 0:
                units *= (1.0 + amt / p)
            p_idx += 1
        tr_val = round(units * p, 4)
        tr_ordered.append((d, tr_val))
        pt_row: dict[str, Any] = {"date": d, "price": p, "tr": tr_val}
        if day_div > 0:
            pt_row["div"] = round(day_div, 4)
        enriched_series.append(pt_row)

    latest_date_str, latest_price = ordered[-1]
    _, latest_tr = tr_ordered[-1]
    latest_dt = dt.date.fromisoformat(latest_date_str)
    first_dt = dt.date.fromisoformat(first_date_str)

    def val_on_or_before(seq: list[tuple[str, float]], target: dt.date, max_forward_days: int = 12) -> float | None:
        t_str = target.isoformat()
        candidate = None
        for d, v in seq:
            if d <= t_str:
                candidate = v
            else:
                break
        if candidate is not None:
            return candidate
        if 0 <= (first_dt - target).days <= max_forward_days:
            return seq[0][1]
        return None

    def pct(curr: float, base: float | None) -> float | None:
        if not base or base <= 0:
            return None
        return round((curr / base - 1.0) * 100.0, 2)

    # Total-return horizon returns (includes official AXA dividends reinvested)
    ret_30d = pct(latest_tr, val_on_or_before(tr_ordered, latest_dt - dt.timedelta(days=30)))
    ret_90d = pct(latest_tr, val_on_or_before(tr_ordered, latest_dt - dt.timedelta(days=90)))
    ret_6m = pct(latest_tr, val_on_or_before(tr_ordered, latest_dt - dt.timedelta(days=182)))
    ret_1y_total = pct(latest_tr, val_on_or_before(tr_ordered, latest_dt - dt.timedelta(days=365)))

    # Price-only horizon returns (raw NAV movement)
    ret_6m_price = pct(latest_price, val_on_or_before(ordered, latest_dt - dt.timedelta(days=182)))
    base_1y_price = val_on_or_before(ordered, latest_dt - dt.timedelta(days=365))
    ret_1y_price = pct(latest_price, base_1y_price)

    # Official trailing 12M dividend summary & annualized yield
    div_12m_sum = round(sum(x["amount"] for x in payouts_sorted), 4)
    div_payouts_12m = len(payouts_sorted)
    div_yield_12m = round((div_12m_sum / latest_price) * 100.0, 2) if (div_12m_sum > 0 and latest_price > 0) else 0.0
    # Dividend contribution over the 1Y window (exact official payouts received inside the window / starting NAV)
    div_in_window_sum = round(cum_div_cash, 4)
    ret_1y_div = round((div_in_window_sum / base_1y_price) * 100.0, 2) if (div_in_window_sum > 0 and base_1y_price) else 0.0

    # When official trailing 12M payouts cover 12 full months (e.g. Nov..Oct) while 1Y NAV window spans Dec..Dec
    # (missing the unpublished Nov payout by ~1 month), also provide trailing_total_est = ret_1y_price + div_12m_on_start
    div_12m_on_start = round((div_12m_sum / base_1y_price) * 100.0, 2) if (div_12m_sum > 0 and base_1y_price) else 0.0
    ret_1y = ret_1y_total

    # YTD from last trading day of prior year
    ytd_tr_base = val_on_or_before(tr_ordered, dt.date(latest_dt.year - 1, 12, 31))
    ytd_pr_base = val_on_or_before(ordered, dt.date(latest_dt.year - 1, 12, 31))
    if ytd_tr_base is None:
        for d, v in tr_ordered:
            if d.startswith(f"{latest_dt.year}-"):
                ytd_tr_base = v
                break
    if ytd_pr_base is None:
        for d, v in ordered:
            if d.startswith(f"{latest_dt.year}-"):
                ytd_pr_base = v
                break
    ret_ytd = pct(latest_tr, ytd_tr_base)
    ret_ytd_price = pct(latest_price, ytd_pr_base)

    # Daily returns on Total Return Index (eliminates artificial ex-div drop spikes!)
    daily_rets = []
    for i in range(1, len(tr_ordered)):
        p0 = tr_ordered[i - 1][1]
        p1 = tr_ordered[i][1]
        if p0 > 0:
            daily_rets.append((p1 - p0) / p0)

    n_rets = len(daily_rets)
    mean_r = sum(daily_rets) / n_rets if n_rets else 0.0
    var_r = sum((r - mean_r) ** 2 for r in daily_rets) / max(1, n_rets - 1) if n_rets > 1 else 0.0
    ann_vol = math.sqrt(var_r * 252.0) * 100.0

    # Total span CAGR / annualized total return
    span_days = max(1, (latest_dt - first_dt).days)
    total_ret = latest_tr / tr_ordered[0][1] - 1.0
    if span_days >= 90 and (1.0 + total_ret) > 0:
        ann_return = ((1.0 + total_ret) ** (365.25 / span_days) - 1.0) * 100.0
    else:
        ann_return = total_ret * (365.25 / span_days) * 100.0

    sharpe = ((ann_return / 100.0 - rf_annual) / (ann_vol / 100.0)) if ann_vol > 0.25 else 0.0

    # Maximum drawdown on Total Return Index AND Price-Only series
    peak_tr = tr_ordered[0][1]
    max_dd = 0.0
    for _, v in tr_ordered:
        if v > peak_tr:
            peak_tr = v
        dd = (v - peak_tr) / peak_tr * 100.0
        if dd < max_dd:
            max_dd = dd

    peak_pr = ordered[0][1]
    price_max_dd = 0.0
    for _, p in ordered:
        if p > peak_pr:
            peak_pr = p
        dd = (p - peak_pr) / peak_pr * 100.0
        if dd < price_max_dd:
            price_max_dd = dd

    # Yearly calendar returns (on Total Return Index)
    by_year: dict[str, list[tuple[str, float]]] = {}
    for d, v in tr_ordered:
        by_year.setdefault(d[:4], []).append((d, v))
    yearly_returns: dict[str, float] = {}
    years_sorted = sorted(by_year.keys())
    for idx, yr in enumerate(years_sorted):
        end_p = by_year[yr][-1][1]
        if idx > 0:
            start_p = by_year[years_sorted[idx - 1]][-1][1]
        else:
            start_p = by_year[yr][0][1]
        if start_p > 0 and len(by_year[yr]) >= 5:
            yearly_returns[yr] = round((end_p / start_p - 1.0) * 100.0, 2)

    div_freq = (div_meta or {}).get("div_freq") or (
        "monthly" if div_payouts_12m >= 10 else ("quarterly" if div_payouts_12m >= 3 else ("annual" if div_payouts_12m >= 1 else "none"))
    )
    return_style = classify_return_style(div_yield_12m, is_dividend or div_payouts_12m > 0)

    # Quadrant assignment (using Total Return Sharpe & Total Return MDD)
    if sharpe >= 0.75 and max_dd >= -12.0:
        quadrant = "core_alpha"
    elif max_dd >= -8.0 and ann_vol <= 10.5:
        quadrant = "defensive_yield"
    elif (ret_6m or 0.0) >= 8.0 or (ret_1y or 0.0) >= 12.0:
        quadrant = "high_beta"
    else:
        quadrant = "watch"

    # Compute 5D factor scores (0 - 100) from real Total Return history + official dividends
    m30 = ret_30d if ret_30d is not None else 0.0
    m6 = ret_6m if ret_6m is not None else 0.0
    m1y = ret_1y if ret_1y is not None else ann_return
    sector_bonus = {"tech": 10, "us_eq": 8, "real_assets": 8, "bond": 6, "multi": 5, "global_eq": 6, "apac_em": 4, "cash": 2}.get(sector_code, 4)
    f_macro = clamp(52 + m30 * 1.8 + m6 * 1.0 + m1y * 0.45 + sector_bonus, 25, 98)
    f_sharpe = clamp(50 + sharpe * 22.0, 20, 99)
    tier1 = any(k in manager for k in ("BlackRock", "J.P. Morgan", "Fidelity", "PIMCO", "AllianceBernstein", "Allianz", "Schroders", "Goldman", "AXA IM", "Franklin", "First Sentier", "Pictet"))
    f_moat = clamp((82 if tier1 else 68) + (6 if len(ordered) >= 200 else 0) + (4 if ann_vol < 18 else -3), 45, 96)
    div_bonus = min(14.0, div_yield_12m * 1.5) if div_yield_12m > 0 else (6.0 if is_dividend else 0.0)
    f_defense = clamp(90 + max_dd * 2.1 + div_bonus + (7 if sector_code in ("bond", "cash", "multi") else 0), 22, 99)
    div_map = {"defensive_yield": 88, "multi": 84, "real_assets": 86, "bond": 82, "apac_em": 78, "global_eq": 76, "us_eq": 72, "tech": 68, "cash": 80}
    f_diversify = clamp(div_map.get(sector_code, 75) + (5 if quadrant in ("core_alpha", "defensive_yield") else 0), 40, 95)

    return {
        "points_count": len(ordered),
        "outliers_cleaned": outliers_cleaned,
        "start_date": first_date_str,
        "end_date": latest_date_str,
        "cleaned_series": enriched_series,
        "ret_30d": ret_30d,
        "ret_90d": ret_90d,
        "ret_6m": ret_6m,
        "ret_6m_price": ret_6m_price,
        "ret_ytd": ret_ytd,
        "ret_ytd_price": ret_ytd_price,
        "ret_1y": ret_1y,
        "ret_1y_total": ret_1y_total,
        "ret_1y_price": ret_1y_price,
        "ret_1y_div": ret_1y_div,
        "div_12m_on_start": div_12m_on_start,
        "div_yield_12m": div_yield_12m,
        "div_12m_sum": div_12m_sum,
        "div_payouts_12m": div_payouts_12m,
        "div_freq": div_freq,
        "div_as_of": (div_meta or {}).get("as_of", ""),
        "return_style": return_style,
        "ann_return": round(ann_return, 2),
        "ann_vol": round(ann_vol, 2),
        "max_dd": round(max_dd, 2),
        "price_max_dd": round(price_max_dd, 2),
        "sharpe": round(sharpe, 2),
        "yearly_returns": yearly_returns,
        "quadrant": quadrant,
        "factors": {
            "macro": round(f_macro, 1),
            "sharpe": round(f_sharpe, 1),
            "moat": round(f_moat, 1),
            "defense": round(f_defense, 1),
            "diversify": round(f_diversify, 1),
        },
        "verified_history": True,
    }


def default_heuristic_factors(sector_code: str, is_dividend: bool, manager: str, div_yield: float = 0.0) -> dict[str, float]:
    """Conservative light-index baseline before real 1Y NAV history is verified.
    Intentionally kept modest (~54-64) so unverified heuristic estimates never outrank verified top funds.
    """
    tier1 = any(k in manager for k in ("BlackRock", "J.P. Morgan", "Fidelity", "PIMCO", "AllianceBernstein", "Allianz", "Schroders", "Goldman", "AXA IM", "Franklin"))
    presets = {
        "tech":        {"macro": 62.0, "sharpe": 56.0, "moat": 68.0, "defense": 42.0, "diversify": 58.0},
        "us_eq":       {"macro": 61.0, "sharpe": 58.0, "moat": 70.0, "defense": 50.0, "diversify": 62.0},
        "global_eq":   {"macro": 59.0, "sharpe": 57.0, "moat": 68.0, "defense": 54.0, "diversify": 66.0},
        "bond":        {"macro": 56.0, "sharpe": 58.0, "moat": 68.0, "defense": 68.0, "diversify": 70.0},
        "multi":       {"macro": 58.0, "sharpe": 58.0, "moat": 68.0, "defense": 64.0, "diversify": 72.0},
        "apac_em":     {"macro": 56.0, "sharpe": 53.0, "moat": 64.0, "defense": 46.0, "diversify": 66.0},
        "real_assets": {"macro": 60.0, "sharpe": 56.0, "moat": 66.0, "defense": 54.0, "diversify": 72.0},
        "europe":      {"macro": 56.0, "sharpe": 55.0, "moat": 66.0, "defense": 54.0, "diversify": 66.0},
        "cash":        {"macro": 50.0, "sharpe": 60.0, "moat": 70.0, "defense": 78.0, "diversify": 68.0},
    }
    base = dict(presets.get(sector_code, presets["global_eq"]))
    if div_yield >= 4.0:
        base["defense"] = min(80.0, base["defense"] + min(10.0, div_yield * 0.9))
    elif is_dividend:
        base["defense"] = min(76.0, base["defense"] + 4.0)
    if tier1:
        base["moat"] = min(76.0, base["moat"] + 4.0)
    return base


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


class AXADataClient:
    """Fetches and caches live AXA Hong Kong ILAS data and global market snapshots."""

    def __init__(self, data_dir: Path):
        self.data_dir = data_dir
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.cache_dir = self.data_dir / "cache"
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        self._plans_cache: tuple[float, list[dict[str, Any]]] | None = None
        self._fund_meta_cache: tuple[float, dict[str, dict[str, Any]]] | None = None
        self._fund_links_cache: tuple[float, dict[tuple[str, str], dict[str, Any]]] | None = None
        self._plan_funds_cache: dict[str, tuple[float, list[dict[str, Any]]]] = {}
        self._market_cache: tuple[float, dict[str, Any]] | None = None
        self._dividends_cache: tuple[float, dict[str, Any]] | None = None

    def get_official_dividends(self, force: bool = False) -> dict[str, Any]:
        """Discover, download, parse, and cache AXA HK official Dividend Payout Summary PDF."""
        now = time.time()
        if not force and self._dividends_cache and (now - self._dividends_cache[0] < 86400):
            return self._dividends_cache[1]

        div_file = self.data_dir / "dividends.json"
        if not force and div_file.exists():
            try:
                cached = json.loads(div_file.read_text(encoding="utf-8"))
                if (now - cached.get("fetched_at", 0) < 86400) and cached.get("entries"):
                    self._dividends_cache = (now, cached)
                    return cached
            except Exception:
                pass

        # Discover latest official Dividend Payout Summary PDF from AXA HK Polaris downloads page
        fallback_pdf_url = (
            "https://hk-axa-web-2024.cdn.prismic.io/hk-axa-web-2024/"
            "AnwXla4LQqwTw0ZX_SigIII%26Polaris-DividendPayoutSummaryofDividendDistributionIO-31Oct2026-.pdf"
        )
        pdf_url = fallback_pdf_url
        try:
            req = urllib.request.Request(
                "https://www.axa.com.hk/en/downloads/investment/polaris-investment-insurance-plan",
                headers=AXA_HEADERS,
            )
            with urllib.request.urlopen(req, timeout=15) as resp:
                raw_b = resp.read()
                if resp.headers.get("Content-Encoding", "").lower() == "gzip" or raw_b[:2] == b"\x1f\x8b":
                    raw_b = gzip.decompress(raw_b)
                html = raw_b.decode("utf-8", errors="replace")
            found = [
                u for u in re.findall(r"https?://[^\"'<> ]+\.pdf", html, re.I)
                if "dividend" in u.lower() or "payout" in u.lower()
            ]
            if found:
                pdf_url = found[0]
        except Exception:
            pass

        try:
            import io
            import pypdf  # type: ignore

            req = urllib.request.Request(pdf_url, headers={"User-Agent": AXA_HEADERS["User-Agent"]})
            with urllib.request.urlopen(req, timeout=25) as resp:
                pdf_bytes = resp.read()

            reader = pypdf.PdfReader(io.BytesIO(pdf_bytes))
            first_txt = (reader.pages[0].extract_text() or "") if reader.pages else ""
            m_asof = re.search(r"(\d{2})/(\d{2})/(\d{4})", first_txt)
            as_of = f"{m_asof.group(3)}-{m_asof.group(2)}-{m_asof.group(1)}" if m_asof else dt.date.today().isoformat()

            pat = re.compile(
                r"^(.+?)\s+(\d{2}/\d{2}/\d{4})\s+"
                r"(USD|HKD|EUR|GBP|AUD|CAD|NZD|RMB|CNH|SGD|JPY|CHF)\s*[^\d\s]+\s+([0-9]+(?:\.[0-9]+)?)\s*$"
            )
            grouped: dict[tuple[str, str, str], list[dict[str, Any]]] = {}
            for page in reader.pages[2:]:
                for ln in (page.extract_text() or "").splitlines():
                    s = ln.strip()
                    if not s or "資料截至" in s or "Data as of" in s:
                        continue
                    m = pat.match(s)
                    if not m:
                        continue
                    raw_name, d_str, ccy, amt_s = m.group(1).strip(), m.group(2), m.group(3), m.group(4)
                    cjk = re.search(r"[\u4e00-\u9fff]", raw_name)
                    en_name = raw_name[: cjk.start()].strip() if cjk else raw_name
                    tc_name = raw_name[cjk.start() :].strip() if cjk else ""
                    dd, mm, yyyy = d_str.split("/")
                    iso_d = f"{yyyy}-{mm}-{dd}"
                    grouped.setdefault((en_name, tc_name, ccy), []).append({"date": iso_d, "amount": float(amt_s)})

            entries: list[dict[str, Any]] = []
            for (en_name, tc_name, ccy), payouts in sorted(grouped.items()):
                payouts.sort(key=lambda x: x["date"])
                # Deduplicate by date
                by_d = {p["date"]: p["amount"] for p in payouts}
                clean_p = [{"date": d, "amount": by_d[d]} for d in sorted(by_d.keys())]
                cnt = len(clean_p)
                freq = "monthly" if cnt >= 10 else ("quarterly" if cnt >= 3 else ("annual" if cnt >= 1 else "none"))
                entries.append({
                    "name_en": en_name,
                    "name_tc": tc_name,
                    "ccy": ccy,
                    "norm_tc": _norm_tc_match(tc_name),
                    "en_tokens": sorted(_norm_en_tokens(en_name)),
                    "div_12m_sum": round(sum(p["amount"] for p in clean_p), 4),
                    "div_payouts_12m": cnt,
                    "div_freq": freq,
                    "payouts": clean_p,
                })

            payload = {
                "fetched_at": now,
                "fetched_iso": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
                "as_of": as_of,
                "source_url": pdf_url,
                "entries_count": len(entries),
                "total_payout_rows": sum(e["div_payouts_12m"] for e in entries),
                "entries": entries,
            }
            div_file.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
            self._dividends_cache = (now, payload)
            return payload
        except Exception as exc:
            if div_file.exists():
                try:
                    cached = json.loads(div_file.read_text(encoding="utf-8"))
                    self._dividends_cache = (now, cached)
                    return cached
                except Exception:
                    pass
            return {
                "fetched_at": now,
                "as_of": "",
                "source_url": pdf_url,
                "entries_count": 0,
                "entries": [],
                "error": str(exc),
            }

    def _match_dividend_entry(self, name_en: str, name_tc: str, ccy: str, div_data: dict[str, Any]) -> dict[str, Any] | None:
        """Match a fund to its official AXA HK dividend record entry if it is a distributing share class."""
        entries = div_data.get("entries") or []
        if not entries:
            return None

        u_en = (name_en or "").upper()
        # Explicitly accumulating share classes (A2, ACC, A(C), plain trailing A without DIS/ADC) must NOT match a DIS twin!
        has_dis_marker = bool(re.search(
            r"\b(MDIS|MDIST|DIS|DIST|MTD|M-DIS|AA|AM|AM2|AM3|A6|A8|A3M|ADC|IRD|HMDIS|MTH|MONTHLY|P8%|P6%|G\s+\w+\s+DIST)\b|派息|收息|分派",
            f"{u_en} {name_tc}",
        ))
        is_explicit_acc = bool(re.search(r"\b(A2|ACC|ACCUMULAT)\b|\(C\)|A2\(C\)|累積", u_en)) and not has_dis_marker
        if is_explicit_acc:
            return None
        # Also block plain "FUND A" from matching an "ADC" or "AA" or "AM" dividend twin
        is_plain_a = bool(re.search(r"\bA\s*$", u_en)) and not has_dis_marker
        if is_plain_a and not re.search(r"BARINGS", u_en):
            return None

        ft = _norm_tc_match(name_tc)
        fe = _norm_en_tokens(name_en)
        best: dict[str, Any] | None = None
        best_score = 0.0

        for e in entries:
            e_ccy = e.get("ccy", "")
            if e_ccy != ccy and {e_ccy, ccy} != {"RMB", "CNH"}:
                continue
            nt = e.get("norm_tc", "")
            et = set(e.get("en_tokens") or [])

            tc_score = 0.0
            if nt and ft:
                if nt == ft:
                    tc_score = 1.0
                elif nt in ft or ft in nt:
                    tc_score = 0.92
                else:
                    common = sum(1 for ch in set(nt) if ch in ft)
                    tc_score = common / max(len(set(nt)), len(set(ft)), 1)
            en_score = len(et & fe) / max(len(et | fe), 1) if et and fe else 0.0
            sc = max(tc_score, en_score) + 0.35 * min(tc_score, en_score)
            if sc > best_score:
                best_score = sc
                best = e

        if best and best_score >= 0.80:
            return best
        # Allow slightly softer match (0.62+) only when fund name explicitly indicates a dividend share class
        if best and best_score >= 0.62 and detect_dividend(name_en, name_tc):
            return best
        return None

    def get_plans(self, force: bool = False) -> list[dict[str, Any]]:
        now = time.time()
        if not force and self._plans_cache and (now - self._plans_cache[0] < 3600):
            return self._plans_cache[1]
        raw = http_get_json(f"{AXA_BASE}/getCategoryList", AXA_HEADERS, timeout=18)
        plans = []
        for item in raw:
            plan_id = (item.get("FTFNCAT") or "").strip()
            if not plan_id or plan_id == "WMWB":
                continue
            name_en = (item.get("FTDESC") or "").strip()
            name_tc = (item.get("FTCDSC") or "").strip()
            plans.append({
                "plan_id": plan_id,
                "code": (item.get("FTFNTP") or "").strip(),
                "name_en": name_en,
                "name_tc": name_tc,
                "name_sc": tc_to_sc_plan(plan_id, name_tc, name_en),
                "source": (item.get("FTFNSRC") or "AXA").strip(),
                "featured": plan_id in FEATURED_PLAN_ORDER,
                "sort_rank": FEATURED_PLAN_ORDER.index(plan_id) if plan_id in FEATURED_PLAN_ORDER else 999,
            })
        plans.sort(key=lambda x: (x["sort_rank"], x["name_en"]))
        self._plans_cache = (now, plans)
        return plans

    def _load_global_fund_metadata(self, force: bool = False) -> tuple[dict[str, dict[str, Any]], dict[tuple[str, str], dict[str, Any]]]:
        now = time.time()
        if not force and self._fund_meta_cache and self._fund_links_cache and (now - self._fund_meta_cache[0] < 3600):
            return self._fund_meta_cache[1], self._fund_links_cache[1]

        with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
            f_info = ex.submit(http_get_json, f"{AXA_BASE}/getFundInfoList", AXA_HEADERS, 20)
            f_list = ex.submit(http_get_json, f"{AXA_BASE}/getFundList", AXA_HEADERS, 20)
            info_rows = f_info.result()
            list_rows = f_list.result()

        meta_map: dict[str, dict[str, Any]] = {}
        for row in info_rows:
            fid = (row.get("FUNDID") or "").strip()
            if fid:
                meta_map[fid] = {
                    "inception_date": (row.get("FNDOC") or "").strip(),
                    "div_flag": (row.get("FNDIVO") or "").strip(),
                    "ccy": (row.get("FNCCY") or "").strip(),
                    "desc_tc": (row.get("FNCDSC") or "").strip(),
                    "desc_en": (row.get("FNDESC") or "").strip(),
                }

        link_map: dict[tuple[str, str], dict[str, Any]] = {}
        for row in list_rows:
            pid = (row.get("FTFNTP") or "").strip()
            fid = (row.get("FUNDID") or "").strip()
            if pid and fid:
                link_map[(pid, fid)] = {
                    "is_active": (row.get("IS_ACTIVE") or "Y").strip() == "Y",
                    "doc_en": (row.get("HTTP_EN") or "").strip(),
                    "doc_tc": (row.get("HTTP_CH") or "").strip(),
                }

        self._fund_meta_cache = (now, meta_map)
        self._fund_links_cache = (now, link_map)
        return meta_map, link_map

    def get_plan_funds(self, plan_id: str, force: bool = False) -> list[dict[str, Any]]:
        now = time.time()
        if not force and plan_id in self._plan_funds_cache and (now - self._plan_funds_cache[plan_id][0] < 1800):
            return self._plan_funds_cache[plan_id][1]

        meta_map, link_map = self._load_global_fund_metadata(force=force)
        div_data = self.get_official_dividends(force=False)
        url = f"{AXA_BASE}/getLatestFundPrice?planName={urllib.parse.quote(plan_id)}"
        raw = http_get_json(url, AXA_HEADERS, timeout=20)

        funds: list[dict[str, Any]] = []
        for fund_id, rows in raw.items():
            if not rows:
                continue
            rows_sorted = sorted(rows, key=lambda x: str(x.get("EFF_DATE") or ""), reverse=True)
            latest = rows_sorted[0]
            prev = rows_sorted[1] if len(rows_sorted) > 1 else None

            nav = latest.get("NAV")
            if nav is None or nav == "":
                nav = latest.get("BID_PRICE") or latest.get("OFFER_PRICE")
            try:
                nav_f = float(nav)
            except (TypeError, ValueError):
                nav_f = None

            prev_nav_f = None
            if prev:
                pn = prev.get("NAV") or prev.get("BID_PRICE") or prev.get("OFFER_PRICE")
                try:
                    prev_nav_f = float(pn)
                except (TypeError, ValueError):
                    prev_nav_f = None

            # Compute day/latest change only if previous date is within 14 days
            day_chg = None
            if nav_f and prev_nav_f and prev_nav_f > 0:
                try:
                    d0 = dt.datetime.strptime(str(latest.get("EFF_DATE")), "%Y%m%d").date()
                    d1 = dt.datetime.strptime(str(prev.get("EFF_DATE")), "%Y%m%d").date()
                    if 0 < (d0 - d1).days <= 14:
                        day_chg = round((nav_f / prev_nav_f - 1.0) * 100.0, 2)
                except Exception:
                    pass

            meta = meta_map.get(fund_id, {})
            link = link_map.get((plan_id, fund_id), {})
            name_en = (latest.get("FUND_NAME_E") or meta.get("desc_en") or fund_id).strip()
            name_tc = (latest.get("FUND_NAME_C") or meta.get("desc_tc") or name_en).strip()
            ccy = (latest.get("FUND_CCY") or meta.get("ccy") or "USD").strip()
            sector = detect_sector(name_en, name_tc)
            manager_i18n = detect_manager_i18n(name_en, name_tc)
            manager = manager_i18n["sc"]
            div_entry = self._match_dividend_entry(name_en, name_tc, ccy, div_data)
            is_div = bool(div_entry) or detect_dividend(name_en, name_tc, meta.get("div_flag", ""))
            div_12m_sum = div_entry["div_12m_sum"] if div_entry else 0.0
            div_payouts_12m = div_entry["div_payouts_12m"] if div_entry else 0
            div_freq = div_entry["div_freq"] if div_entry else "none"
            div_yield_12m = round((div_12m_sum / nav_f) * 100.0, 2) if (div_12m_sum > 0 and nav_f and nav_f > 0) else 0.0
            return_style = classify_return_style(div_yield_12m, is_div)

            # Load cached history metrics if already fetched on disk
            hist_metrics = self._read_cached_history_metrics(plan_id, fund_id)
            factors = hist_metrics["factors"] if hist_metrics else default_heuristic_factors(sector["code"], is_div, manager, div_yield_12m)

            funds.append({
                "plan_id": plan_id,
                "fund_id": fund_id,
                "name_en": name_en,
                "name_tc": name_tc,
                "ccy": ccy,
                "nav": round(nav_f, 4) if nav_f is not None else None,
                "bid_price": latest.get("BID_PRICE"),
                "offer_price": latest.get("OFFER_PRICE"),
                "valuation_date": (latest.get("DISPLAY_DATE") or "").strip(),
                "eff_date": str(latest.get("EFF_DATE") or ""),
                "day_chg": day_chg,
                "is_active": link.get("is_active", True),
                "doc_en": link.get("doc_en", ""),
                "doc_tc": link.get("doc_tc", ""),
                "inception_date": meta.get("inception_date", ""),
                "manager": manager,
                "manager_en": manager_i18n["en"],
                "manager_sc": manager_i18n["sc"],
                "manager_tc": manager_i18n["tc"],
                "sector_code": sector["code"],
                "sector_sc": sector["sc"],
                "sector_tc": sector["tc"],
                "sector_en": sector["en"],
                "risk_level": sector["risk"],
                "is_dividend": is_div,
                "div_yield_12m": div_yield_12m,
                "div_12m_sum": div_12m_sum,
                "div_payouts_12m": div_payouts_12m,
                "div_freq": div_freq,
                "div_as_of": div_data.get("as_of", "") if div_entry else "",
                "div_source_url": div_data.get("source_url", "") if div_entry else "",
                "return_style": return_style,
                "factors": factors,
                "metrics": hist_metrics,
            })

        funds.sort(key=lambda x: (not x["is_active"], not bool(x["metrics"]), x["fund_id"]))
        self._plan_funds_cache[plan_id] = (now, funds)
        return funds

    def _history_cache_path(self, plan_id: str, fund_id: str) -> Path:
        safe = re.sub(r"[^A-Za-z0-9_-]", "_", f"{plan_id}__{fund_id}")
        return self.cache_dir / f"hist_{safe}.json"

    def _read_cached_history_metrics(self, plan_id: str, fund_id: str) -> dict[str, Any] | None:
        p = self._history_cache_path(plan_id, fund_id)
        if not p.exists():
            return None
        try:
            payload = json.loads(p.read_text(encoding="utf-8"))
            return payload.get("metrics")
        except Exception:
            return None

    def get_fund_history(
        self,
        plan_id: str,
        fund_id: str,
        years: int = 1,
        force: bool = False,
        fund_meta: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Fetch real daily NAV history from AXA HK getHistoricalFundPrice."""
        cache_file = self._history_cache_path(plan_id, fund_id)
        now = time.time()
        if not force and cache_file.exists():
            try:
                cached = json.loads(cache_file.read_text(encoding="utf-8"))
                if (now - cached.get("fetched_at", 0) < 43200) and cached.get("years", 1) >= years:
                    return cached
            except Exception:
                pass

        end_dt = dt.date.today()
        # Query in <=1 year chunks for maximum AXA API stability
        all_rows: list[dict[str, Any]] = []
        years = max(1, min(3, years))
        for y_offset in range(years):
            seg_end = end_dt - dt.timedelta(days=365 * y_offset)
            extra = 10 if y_offset == years - 1 else 0
            seg_start = end_dt - dt.timedelta(days=365 * (y_offset + 1) + extra) + dt.timedelta(days=1 if y_offset > 0 else 0)
            url = (
                f"{AXA_BASE}/getHistoricalFundPrice?"
                f"plan={urllib.parse.quote(plan_id)}&fund={urllib.parse.quote(fund_id)}"
                f"&startDate={seg_start.isoformat()}&endDate={seg_end.isoformat()}"
            )
            res = http_get_json(url, AXA_HEADERS, timeout=25)
            rows = res.get("data") or []
            all_rows.extend(rows)

        # Deduplicate & sort series
        by_date: dict[str, dict[str, Any]] = {}
        name_en = fund_meta.get("name_en", "") if fund_meta else ""
        name_tc = fund_meta.get("name_tc", "") if fund_meta else ""
        ccy = fund_meta.get("ccy", "USD") if fund_meta else "USD"

        for r in all_rows:
            d = (r.get("DISPLAY_DATE") or "").replace("/", "-")
            p = r.get("NAV")
            if p is None or p == "":
                p = r.get("BID_PRICE") or r.get("OFFER_PRICE")
            try:
                pf = float(p)
            except (TypeError, ValueError):
                continue
            if d and pf > 0:
                by_date[d] = {"date": d, "price": round(pf, 4)}
                if not name_en and r.get("FUND_NAME_E"):
                    name_en = r["FUND_NAME_E"]
                if not name_tc and r.get("FUND_NAME_C"):
                    name_tc = r["FUND_NAME_C"]
                if r.get("FUND_CCY"):
                    ccy = r["FUND_CCY"]

        series = [by_date[k] for k in sorted(by_date.keys())]
        sector = detect_sector(name_en, name_tc)
        manager = detect_manager(name_en, name_tc)
        div_data = self.get_official_dividends(force=False)
        div_entry = self._match_dividend_entry(name_en, name_tc, ccy, div_data)
        is_div = bool(div_entry) or detect_dividend(name_en, name_tc)
        payouts = div_entry["payouts"] if div_entry else []
        div_meta = {
            "as_of": div_data.get("as_of", ""),
            "source_url": div_data.get("source_url", ""),
            "div_freq": div_entry["div_freq"] if div_entry else "none",
        }
        metrics = compute_quant_metrics(series, sector["code"], is_div, manager, dividends=payouts, div_meta=div_meta)
        clean_series = metrics.pop("cleaned_series", series)

        payload = {
            "plan_id": plan_id,
            "fund_id": fund_id,
            "name_en": name_en,
            "name_tc": name_tc,
            "ccy": ccy,
            "years": years,
            "fetched_at": now,
            "fetched_iso": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "dividends": payouts,
            "div_as_of": div_data.get("as_of", "") if div_entry else "",
            "div_source_url": div_data.get("source_url", "") if div_entry else "",
            "series": clean_series,
            "metrics": metrics,
        }
        cache_file.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")

        # Update in-memory plan funds cache if present
        if plan_id in self._plan_funds_cache:
            for item in self._plan_funds_cache[plan_id][1]:
                if item["fund_id"] == fund_id:
                    item["metrics"] = metrics
                    item["factors"] = metrics["factors"]
                    break
        return payload

    def _yahoo_fetch_chart(self, symbol: str, range_str: str = "1y", interval: str = "1d") -> dict[str, Any]:
        """Fetch Yahoo Finance v8 chart payload with query1 -> query2 automatic failover."""
        q_sym = urllib.parse.quote(symbol, safe="")
        last_err: Exception | None = None
        for host in ("query1.finance.yahoo.com", "query2.finance.yahoo.com"):
            url = f"https://{host}/v8/finance/chart/{q_sym}?range={urllib.parse.quote(range_str)}&interval={urllib.parse.quote(interval)}"
            try:
                data = http_get_json(url, YAHOO_HEADERS, timeout=12, retries=2)
                chart = data.get("chart") or {}
                if chart.get("error"):
                    raise RuntimeError(str(chart["error"]))
                results = chart.get("result") or []
                if not results:
                    raise RuntimeError(f"Empty Yahoo chart result for {symbol}")
                return results[0]
            except Exception as exc:
                last_err = exc
        raise last_err if last_err else RuntimeError(f"Failed to fetch Yahoo Finance chart for {symbol}")

    def _market_cache_path(self, symbol: str, range_str: str) -> Path:
        safe = re.sub(r"[^A-Za-z0-9_-]", "_", f"{symbol}__{range_str}")
        return self.cache_dir / f"market_{safe}.json"

    @staticmethod
    def _parse_yahoo_series(result: dict[str, Any], digits: int = 2) -> list[dict[str, Any]]:
        timestamps = result.get("timestamp") or []
        quotes = (result.get("indicators") or {}).get("quote") or [{}]
        closes = quotes[0].get("close") or []
        by_date: dict[str, float] = {}
        for ts, c in zip(timestamps, closes):
            if ts is None or c is None:
                continue
            try:
                cf = float(c)
            except (TypeError, ValueError):
                continue
            if cf <= 0:
                continue
            d_str = dt.datetime.fromtimestamp(int(ts), tz=dt.timezone.utc).strftime("%Y-%m-%d")
            by_date[d_str] = round(cf, digits)
        return [{"date": d, "price": by_date[d]} for d in sorted(by_date.keys())]

    @staticmethod
    def _calc_market_metrics(series: list[dict[str, Any]], latest_price: float | None = None) -> dict[str, Any]:
        if not series:
            return {
                "points_count": 0,
                "ret_5d": None,
                "ret_1m": None,
                "ret_3m": None,
                "ret_6m": None,
                "ret_ytd": None,
                "ret_1y": None,
                "ann_vol": None,
                "max_dd": None,
                "high": None,
                "low": None,
            }
        ordered = [(x["date"], float(x["price"])) for x in series]
        last_d_str, last_p = ordered[-1]
        if latest_price is not None and latest_price > 0:
            last_p = float(latest_price)
        latest_dt = dt.date.fromisoformat(last_d_str)
        first_dt = dt.date.fromisoformat(ordered[0][0])

        def price_on_or_before(target: dt.date, max_forward_days: int = 10) -> float | None:
            t_str = target.isoformat()
            cand = None
            for d, p in ordered:
                if d <= t_str:
                    cand = p
                else:
                    break
            if cand is not None:
                return cand
            if 0 <= (first_dt - target).days <= max_forward_days:
                return ordered[0][1]
            return None

        def pct(base: float | None) -> float | None:
            if not base or base <= 0:
                return None
            return round((last_p / base - 1.0) * 100.0, 2)

        ret_5d = pct(ordered[-6][1] if len(ordered) >= 6 else ordered[0][1])
        ret_1m = pct(price_on_or_before(latest_dt - dt.timedelta(days=30)))
        ret_3m = pct(price_on_or_before(latest_dt - dt.timedelta(days=90)))
        ret_6m = pct(price_on_or_before(latest_dt - dt.timedelta(days=182)))
        ret_1y = pct(price_on_or_before(latest_dt - dt.timedelta(days=365)))

        ytd_base = price_on_or_before(dt.date(latest_dt.year - 1, 12, 31))
        if ytd_base is None:
            for d, p in ordered:
                if d.startswith(f"{latest_dt.year}-"):
                    ytd_base = p
                    break
        ret_ytd = pct(ytd_base)

        daily_rets = []
        for i in range(1, len(ordered)):
            p0, p1 = ordered[i - 1][1], ordered[i][1]
            if p0 > 0:
                daily_rets.append((p1 - p0) / p0)
        n = len(daily_rets)
        mean_r = sum(daily_rets) / n if n else 0.0
        var_r = sum((r - mean_r) ** 2 for r in daily_rets) / max(1, n - 1) if n > 1 else 0.0
        ann_vol = round(math.sqrt(var_r * 252.0) * 100.0, 2) if n > 5 else None

        peak = ordered[0][1]
        max_dd = 0.0
        prices = [p for _, p in ordered]
        for p in prices:
            if p > peak:
                peak = p
            dd = (p - peak) / peak * 100.0
            if dd < max_dd:
                max_dd = dd

        return {
            "points_count": len(ordered),
            "ret_5d": ret_5d,
            "ret_1m": ret_1m,
            "ret_3m": ret_3m,
            "ret_6m": ret_6m,
            "ret_ytd": ret_ytd,
            "ret_1y": ret_1y,
            "ann_vol": ann_vol,
            "max_dd": round(max_dd, 2),
            "high": round(max(prices), 4 if max(prices) < 20 else 2),
            "low": round(min(prices), 4 if min(prices) < 20 else 2),
        }

    def get_market_history(self, symbol: str, range_str: str = "1y", force: bool = False) -> dict[str, Any]:
        """Fetch and cache Yahoo Finance daily historical chart series for any market index/benchmark."""
        allowed_ranges = {"1mo", "3mo", "6mo", "ytd", "1y", "2y", "5y"}
        if range_str not in allowed_ranges:
            range_str = "1y"
        cache_file = self._market_cache_path(symbol, range_str)
        now = time.time()
        if not force and cache_file.exists():
            try:
                cached = json.loads(cache_file.read_text(encoding="utf-8"))
                if now - cached.get("fetched_at", 0) < 900:
                    return cached
            except Exception:
                pass

        digits = 4 if symbol in ("HKD=X",) else 2
        result = self._yahoo_fetch_chart(symbol, range_str=range_str, interval="1d")
        meta = result.get("meta") or {}
        series = self._parse_yahoo_series(result, digits=digits)
        price = meta.get("regularMarketPrice")
        if price is None and series:
            price = series[-1]["price"]
        prev_close = series[-2]["price"] if len(series) >= 2 else meta.get("chartPreviousClose")
        chg_pct = ((price - prev_close) / prev_close * 100.0) if (price and prev_close) else 0.0
        chg_abs = (price - prev_close) if (price is not None and prev_close is not None) else 0.0
        ts = meta.get("regularMarketTime")
        trade_date = dt.datetime.fromtimestamp(ts).strftime("%Y-%m-%d") if ts else (series[-1]["date"] if series else dt.date.today().isoformat())
        metrics = self._calc_market_metrics(series, latest_price=price)

        known = next((x for x in GLOBAL_TICKERS if x["symbol"] == symbol), None)
        if not known:
            known = next((x for x in BENCHMARK_TICKERS if x["symbol"] == symbol), None)
        short_name = meta.get("shortName") or meta.get("longName") or symbol

        payload = {
            "symbol": symbol,
            "range": range_str,
            "name_en": known["name_en"] if known else short_name,
            "name_sc": known["name_sc"] if known else short_name,
            "name_tc": known["name_tc"] if known else short_name,
            "currency": meta.get("currency") or "",
            "exchange": meta.get("fullExchangeName") or meta.get("exchangeName") or "",
            "price": round(float(price), digits) if price is not None else None,
            "prev_close": round(float(prev_close), digits) if prev_close is not None else None,
            "chg_pct": round(float(chg_pct), 2),
            "chg_bps": round(chg_abs * 100.0, 1) if symbol == "^TNX" else None,
            "trade_date": trade_date,
            "yahoo_url": f"https://finance.yahoo.com/quote/{urllib.parse.quote(symbol, safe='')}",
            "fetched_at": now,
            "fetched_iso": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "source": "Yahoo Finance Public Chart API",
            "metrics": metrics,
            "series": series,
        }
        cache_file.write_text(json.dumps(payload, ensure_ascii=False), encoding="utf-8")
        return payload

    def get_global_market(self, force: bool = False) -> dict[str, Any]:
        now = time.time()
        if not force and self._market_cache and (now - self._market_cache[0] < 900):
            return self._market_cache[1]

        def fetch_one(item: dict[str, str]) -> dict[str, Any]:
            sym = item["symbol"]
            digits = 4 if item["id"] == "usdhkd" else 2
            yahoo_url = f"https://finance.yahoo.com/quote/{urllib.parse.quote(sym, safe='')}"
            try:
                hist = self.get_market_history(sym, range_str="1y", force=force)
                series = hist.get("series") or []
                spark = [pt["price"] for pt in series[-30:]]
                m = hist.get("metrics") or {}
                return {
                    **item,
                    "price": hist.get("price"),
                    "prev_close": hist.get("prev_close"),
                    "chg_pct": hist.get("chg_pct", 0.0),
                    "chg_bps": hist.get("chg_bps"),
                    "ret_5d": m.get("ret_5d"),
                    "ret_1m": m.get("ret_1m"),
                    "ret_ytd": m.get("ret_ytd"),
                    "ret_1y": m.get("ret_1y"),
                    "high_52w": m.get("high"),
                    "low_52w": m.get("low"),
                    "sparkline": spark,
                    "trade_date": hist.get("trade_date") or dt.date.today().isoformat(),
                    "exchange": hist.get("exchange") or "",
                    "currency": hist.get("currency") or "",
                    "yahoo_url": yahoo_url,
                    "live": hist.get("price") is not None,
                }
            except Exception as exc:
                return {
                    **item,
                    "price": None,
                    "prev_close": None,
                    "chg_pct": 0.0,
                    "chg_bps": None,
                    "ret_5d": None,
                    "ret_1m": None,
                    "ret_ytd": None,
                    "ret_1y": None,
                    "high_52w": None,
                    "low_52w": None,
                    "sparkline": [],
                    "trade_date": dt.date.today().isoformat(),
                    "yahoo_url": yahoo_url,
                    "live": False,
                    "error": str(exc),
                }

        items: list[dict[str, Any]] = []
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
            futures = [ex.submit(fetch_one, item) for item in GLOBAL_TICKERS]
            for f in futures:
                items.append(f.result())

        payload = {
            "fetched_at": now,
            "fetched_iso": dt.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "source": "Yahoo Finance (query1/query2.finance.yahoo.com)",
            "items": items,
        }
        self._market_cache = (now, payload)
        return payload
