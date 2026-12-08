import { ArrowRight } from 'lucide-react'
import { PROJECTS, UI_COPY, type Lang, type ProjectItem, type WorkCategory } from '../data/content'
import { Reveal } from './Reveal'

interface SelectedWorkProps {
  lang: Lang
  activeCategory: WorkCategory
  onChangeCategory: (category: WorkCategory) => void
  onSelectProject: (project: ProjectItem) => void
}

export function SelectedWork({
  lang,
  activeCategory,
  onChangeCategory,
  onSelectProject,
}: SelectedWorkProps) {
  const copy = UI_COPY.work

  const filtered =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory)

  const [featured, ...rest] = filtered

  return (
    <section id="value" className="section-block">
      <div className="container">
        <Reveal>
          <div className="section-top">
          <div className="section-heading-group">
            <span className="section-index">{copy.index}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
          </div>

          <div className="filter-tabs" role="tablist" aria-label={copy.title[lang]}>
            {copy.filters.map((tab) => {
              const isActive = activeCategory === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'active' : ''}`}
                  onClick={() => onChangeCategory(tab.key)}
                >
                  {tab.label[lang]}
                </button>
              )
            })}
          </div>
        </div>
        </Reveal>

        {featured && (
          <Reveal delayMs={40}>
          <article className="featured-work">
            <button
              type="button"
              className="featured-plate-btn"
              onClick={() => onSelectProject(featured)}
              aria-label={`${copy.readNote[lang]}: ${featured.title[lang]}`}
            >
              <div className="featured-plate-inner">
                <img
                  src={featured.image}
                  alt={featured.imageAlt[lang]}
                  className="editorial-photo"
                  loading="lazy"
                />
              </div>
            </button>

            <div className="featured-body">
              <div className="work-meta-line">
                {featured.year} · {featured.categoryLabel[lang]}
              </div>
              <h3 className="featured-title">{featured.title[lang]}</h3>
              <p className="featured-summary">{featured.summary[lang]}</p>

              <div className="featured-outcomes">
                {featured.outcomes.map((outcome, index) => (
                  <span key={outcome.en}>
                    {index > 0 && <span className="outcome-sep"> / </span>}
                    {outcome[lang]}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="text-link"
                onClick={() => onSelectProject(featured)}
              >
                <span>{copy.readNote[lang]}</span>
                <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </article>
          </Reveal>
        )}

        {rest.length > 0 && (
          <Reveal delayMs={60}>
          <div className="work-list">
            {rest.map((project) => (
              <button
                key={project.id}
                type="button"
                className="work-row"
                onClick={() => onSelectProject(project)}
              >
                <div className="work-row-thumb">
                  <img
                    src={project.image}
                    alt={project.imageAlt[lang]}
                    className="editorial-photo"
                    loading="lazy"
                  />
                </div>

                <div className="work-row-content">
                  <h3 className="work-row-title">{project.title[lang]}</h3>
                  <p className="work-row-subtitle">{project.subtitle[lang]}</p>
                </div>

                <div className="work-row-meta">
                  {project.categoryLabel[lang]} · {project.year}
                </div>

                <div className="work-row-arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={1.6} />
                </div>
              </button>
            ))}
          </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
