interface BrandMarkProps {
  name: string
}

/**
 * Minimalist Hong Kong private-finance black & champagne-gold typographic mark ("dvdz").
 * Relies purely on editorial serif letterforms and brushed-gold restraint — zero extraneous icons.
 */
export function BrandMark({ name }: BrandMarkProps) {
  return (
    <a href="#top" className="brand-mark" aria-label={`dvdz — ${name}`}>
      <span className="dvdz-plaque" aria-hidden="true">
        <span className="dvdz-letters">
          <span>d</span>
          <span>v</span>
          <span>d</span>
          <span className="dvdz-italic">z</span>
        </span>
      </span>
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-name-text">{name}</span>
    </a>
  )
}
