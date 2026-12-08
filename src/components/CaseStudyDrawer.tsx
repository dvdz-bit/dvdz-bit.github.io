import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { PROJECTS, UI_COPY, type Lang, type ProjectItem } from '../data/content'

interface CaseStudyDrawerProps {
  lang: Lang
  project: ProjectItem | null
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
}

export function CaseStudyDrawer({
  lang,
  project,
  onClose,
  onSelectProject,
}: CaseStudyDrawerProps) {
  useEffect(() => {
    if (!project) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  const copy = UI_COPY.work.drawer
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div className="work-meta-line">
            {copy.label[lang]} · {project.year}
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close note"
          >
            <X size={17} strokeWidth={1.6} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-plate">
            <img
              src={project.image}
              alt={project.imageAlt[lang]}
              className="editorial-photo"
            />
          </div>

          <div className="work-meta-line">{project.perspective[lang]}</div>
          <h3 id="case-study-title" className="drawer-title">
            {project.title[lang]}
          </h3>
          <p className="drawer-lead">{project.summary[lang]}</p>

          <div className="drawer-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label.en}>
                <div className="drawer-metric-label">{metric.label[lang]}</div>
                <div className="drawer-metric-val">{metric.value[lang]}</div>
              </div>
            ))}
          </div>

          <div className="drawer-section">
            <h4>{copy.context[lang]}</h4>
            <p>{project.context[lang]}</p>
          </div>

          <div className="drawer-section">
            <h4>{copy.approach[lang]}</h4>
            <ul className="drawer-bullets">
              {project.approach.map((point) => (
                <li key={point.en}>{point[lang]}</li>
              ))}
            </ul>
          </div>

          <div className="drawer-section">
            <h4>{copy.takeaway[lang]}</h4>
            <p>{project.takeaway[lang]}</p>
          </div>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectProject(prevProject)}
          >
            <ArrowLeft size={14} strokeWidth={1.7} />
            <span>{copy.prev[lang]}</span>
          </button>
          <button
            type="button"
            className="drawer-nav-btn"
            onClick={() => onSelectProject(nextProject)}
          >
            <span>{copy.next[lang]}</span>
            <ArrowRight size={14} strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </div>
  )
}
