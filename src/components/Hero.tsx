import { ArrowRight } from 'lucide-react'
import { SITE_CONFIG, UI_COPY, type Lang } from '../data/content'
import { DualCityClock } from './DualCityClock'

interface HeroProps {
  lang: Lang
  onOpenHeroPhoto: () => void
}

export function Hero({ lang, onOpenHeroPhoto }: HeroProps) {
  const copy = UI_COPY.hero

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">
            {copy.titleLead[lang]}
            {lang === 'zh' && <br />}
            <span className="hero-title-emphasis">{copy.titleEmphasis[lang]}</span>
          </h1>

          <p className="hero-deck">{copy.deck[lang]}</p>

          <p className="hero-subtitle">{copy.subtitle[lang]}</p>

          <div className="hero-actions">
            <a href="#value" className="btn-primary">
              {copy.primaryCta[lang]}
            </a>
            <a href="#journal" className="btn-secondary">
              <span>{copy.secondaryCta[lang]}</span>
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </div>

          <dl className="hero-meta-strip">
            {copy.meta.map((item, idx) => (
              <div key={item.label.en} className="meta-item">
                <dt className="meta-label">{item.label[lang]}</dt>
                <dd className="meta-value" style={{ margin: 0 }}>
                  {idx === 0 ? (
                    <DualCityClock lang={lang} variant="hero" />
                  ) : (
                    item.value[lang]
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual">
          <button
            type="button"
            className="portrait-frame-btn"
            onClick={onOpenHeroPhoto}
            aria-label={copy.portraitCaptionLeft[lang]}
          >
            <img
              src={SITE_CONFIG.heroPhoto}
              alt={copy.portraitCaptionLeft[lang]}
              loading="eager"
            />
          </button>
          <div className="portrait-caption">
            <span>{copy.portraitCaptionLeft[lang]}</span>
            <span>{copy.portraitCaptionRight[lang]}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
