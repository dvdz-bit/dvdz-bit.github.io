import { UI_COPY, type Lang } from '../data/content'
import { Reveal } from './Reveal'

interface NowProps {
  lang: Lang
}

export function Now({ lang }: NowProps) {
  const copy = UI_COPY.now

  return (
    <section id="now" className="section-block section-now">
      <div className="container editorial-split">
        <Reveal className="editorial-aside">
          <div className="section-heading-group">
            <span className="section-index">{copy.index}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
          </div>

          <div className="now-updated">
            <span className="now-dot" aria-hidden="true" />
            <span>{copy.updated[lang]}</span>
          </div>

          <p className="aside-note">{copy.asideNote[lang]}</p>
        </Reveal>

        <Reveal delayMs={50}>
          <ul className="now-list">
            {copy.items.map((item) => (
              <li key={item.label.en} className="now-row">
                <span className="now-label">{item.label[lang]}</span>
                <p className="now-text">{item.text[lang]}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
