interface BrandMarkProps {
  name: string
}

/**
 * Compact Swiss-architectural stacked lockup (~106×34px):
 * 34px black-and-champagne-gold circular medallion (Canadian Rockies behind Hong Kong Victoria Harbour)
 * paired 1:1 in height with a squared 5×2 stacked "DAVID / ZHANG" Outfit geometric wordmark.
 */
export function BrandMark({ name }: BrandMarkProps) {
  return (
    <a href="#top" className="brand-mark" aria-label={name}>
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 64 64" width="34" height="34">
          <defs>
            <clipPath id="headerMedallionClip">
              <circle cx="32" cy="32" r="28" />
            </clipPath>
            <linearGradient id="headerObsidian" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1A1A18" />
              <stop offset="100%" stopColor="#0A0A09" />
            </linearGradient>
            <linearGradient id="headerGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2DFB4" />
              <stop offset="52%" stopColor="#CFA964" />
              <stop offset="100%" stopColor="#A88240" />
            </linearGradient>
            <linearGradient id="headerPeakGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DFC48A" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#9A783C" stopOpacity="0.18" />
            </linearGradient>
          </defs>

          <circle cx="32" cy="32" r="30.5" fill="url(#headerObsidian)" />

          <g clipPath="url(#headerMedallionClip)">
            {/* Canadian Rockies Peaks (Background) */}
            <path
              d="M 2 44 L 15 22 L 23 30 L 34 14 L 44 26 L 52 19 L 62 44 Z"
              fill="url(#headerPeakGold)"
            />
            <path
              d="M 5 41 L 15 22 L 23 30 L 34 14 L 44 26 L 52 19 L 60 39"
              fill="none"
              stroke="#DFC48A"
              strokeOpacity="0.8"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />

            {/* Hong Kong Victoria Harbour Skyline (Foreground) */}
            <rect x="12" y="34" width="5.5" height="10" fill="url(#headerGold)" opacity="0.88" />

            {/* Bank of China Tower */}
            <path d="M 20 44 L 20 27 L 28.5 22 L 28.5 44 Z" fill="url(#headerGold)" />
            <line x1="25.5" y1="23.8" x2="25.5" y2="16.5" stroke="#F2DFB4" strokeWidth="1.25" />
            <line x1="27.8" y1="22.4" x2="27.8" y2="18.2" stroke="#F2DFB4" strokeWidth="1.05" />
            <path
              d="M 20.6 35 L 28 28.5 M 20.6 28.5 L 28 35 M 20.6 42 L 28 35.5 M 20.6 35.5 L 28 42"
              stroke="#121210"
              strokeWidth="1.1"
            />

            {/* IFC Two */}
            <path
              d="M 33.5 44 L 33.5 20.5 L 35.2 16.5 L 40.3 16.5 L 42 20.5 L 42 44 Z"
              fill="url(#headerGold)"
            />
            <line
              x1="37.75"
              y1="18.5"
              x2="37.75"
              y2="43.5"
              stroke="#121210"
              strokeWidth="0.95"
              strokeOpacity="0.55"
            />

            <rect x="45" y="33" width="6" height="11" fill="url(#headerGold)" opacity="0.86" />

            {/* Victoria Harbour Water & Shimmer */}
            <line x1="6" y1="44.5" x2="58" y2="44.5" stroke="url(#headerGold)" strokeWidth="1.4" />
            <line
              x1="15"
              y1="49"
              x2="49"
              y2="49"
              stroke="#D5B26E"
              strokeOpacity="0.68"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <line
              x1="23"
              y1="53.2"
              x2="41"
              y2="53.2"
              stroke="#D5B26E"
              strokeOpacity="0.42"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
          </g>

          <circle
            cx="32"
            cy="32"
            r="29.4"
            fill="none"
            stroke="url(#headerGold)"
            strokeWidth="1.5"
          />
        </svg>
      </span>

      <span className="brand-stack">
        <span className="brand-line brand-line--first">DAVID</span>
        <span className="brand-line brand-line--last">ZHANG</span>
      </span>
    </a>
  )
}
