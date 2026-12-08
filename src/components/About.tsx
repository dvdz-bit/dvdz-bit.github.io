import { SITE_CONFIG, UI_COPY, type Lang } from '../data/content'
import { Reveal } from './Reveal'

interface AboutProps {
  lang: Lang
  onOpenAboutPhoto: () => void
}

export function About({ lang, onOpenAboutPhoto }: AboutProps) {
  const copy = UI_COPY.about

  return (
    <section id="about" className="section-block">
      <div className="container editorial-split">
        <Reveal className="editorial-aside">
          <div className="section-heading-group">
            <span className="section-index">{copy.index}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
          </div>
          <blockquote className="about-quote">{copy.quote[lang]}</blockquote>

          <figure className="about-photo-figure">
            <button
              type="button"
              className="journal-frame ratio-4x3"
              onClick={onOpenAboutPhoto}
              aria-label={copy.photoCaption[lang]}
            >
              <img
                src={SITE_CONFIG.aboutPhoto}
                alt={copy.photoCaption[lang]}
                className="editorial-photo"
                loading="lazy"
              />
            </button>
            <figcaption className="about-photo-caption">
              {copy.photoCaption[lang]}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delayMs={60}>
          <div className="about-paragraphs">
            {copy.paragraphs.map((p) => (
              <p key={p.en}>{p[lang]}</p>
            ))}
          </div>

          <dl className="facts-grid">
            {copy.facts.map((fact) => (
              <div key={fact.label.en} className="fact-cell">
                <dt className="fact-label">{fact.label[lang]}</dt>
                <dd className="fact-value" style={{ margin: 0 }}>
                  {fact.value[lang]}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
