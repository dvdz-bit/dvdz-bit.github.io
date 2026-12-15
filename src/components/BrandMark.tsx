interface BrandMarkProps {
  name: string
}

/**
 * Compact 1:1 height-matched brand lockup:
 * Custom navy-gold DZ squircle emblem paired with stacked "DAVID / ZHANG" (no Chinese name).
 */
export function BrandMark({ name }: BrandMarkProps) {
  return (
    <a href="#top" className="brand-mark" aria-label={name}>
      <span className="brand-emblem" aria-hidden="true">
        <img src="/logo-dz.png" alt="" width="36" height="36" />
      </span>

      <span className="brand-stack">
        <span className="brand-line brand-line--first">DAVID</span>
        <span className="brand-line brand-line--last">ZHANG</span>
      </span>
    </a>
  )
}
