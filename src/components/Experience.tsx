import { EXPERIENCE_LEDGER, UI_COPY, type Lang } from '../data/content'
import { Reveal } from './Reveal'

interface ExperienceProps {
  lang: Lang
}

export function Experience({ lang }: ExperienceProps) {
  const copy = UI_COPY.trajectory

  return (
    <section id="trajectory" className="section-block section-band">
      <div className="container editorial-split">
        <Reveal className="editorial-aside">
          <div className="section-heading-group">
            <span className="section-index">{copy.index}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
          </div>
          <p className="aside-note">{copy.asideNote[lang]}</p>
        </Reveal>

        <div>
          <Reveal delayMs={50}>
            <div className="ledger-list">
              {EXPERIENCE_LEDGER.map((item) => (
                <article key={`${item.period.en}-${item.role.en}`} className="ledger-row">
                  <div className="ledger-period">{item.period[lang]}</div>
                  <div>
                    <div className="ledger-role-header">
                      <h3 className="ledger-role">
                        {item.role[lang]}
                        <span className="ledger-org"> — {item.organization[lang]}</span>
                      </h3>
                      <span className="ledger-location">{item.location[lang]}</span>
                    </div>
                    <p className="ledger-summary">{item.summary[lang]}</p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <div className="capabilities-block">
              <h3 className="sub-heading">{copy.valueHeading[lang]}</h3>
              <div className="pillars-grid">
                {copy.valuePillars.map((pillar) => (
                  <div key={pillar.num} className="pillar-item">
                    <span className="pillar-num">{pillar.num}</span>
                    <h4 className="pillar-title">{pillar.title[lang]}</h4>
                    <p className="pillar-desc">{pillar.desc[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
