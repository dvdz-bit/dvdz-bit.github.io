import { ArrowRight } from 'lucide-react'
import { PROJECTS, UI_COPY, type Lang, type ProjectItem } from '../data/content'
import { Reveal } from './Reveal'

interface SelectedWorkProps {
  lang: Lang
  onSelectProject: (project: ProjectItem) => void
}

export function SelectedWork({ lang, onSelectProject }: SelectedWorkProps) {
  const copy = UI_COPY.work

  return (
    <section id="value" className="section-block">
      <div className="container editorial-split">
        <Reveal className="editorial-aside">
          <div className="section-heading-group">
            <span className="section-index">{copy.index}</span>
            <h2 className="section-title">{copy.title[lang]}</h2>
          </div>
          <p className="aside-note">{copy.asideNote[lang]}</p>
        </Reveal>

        <Reveal delayMs={50}>
          <div className="writing-index">
            {PROJECTS.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                className="writing-row"
                onClick={() => onSelectProject(project)}
              >
                <div className="writing-row-meta">
                  <span className="writing-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="writing-year">{project.year}</span>
                </div>

                <div className="writing-row-body">
                  <div className="writing-row-top">
                    <h3 className="writing-row-title">{project.title[lang]}</h3>
                    <span className="writing-row-cat">{project.categoryLabel[lang]}</span>
                  </div>
                  <p className="writing-row-subtitle">{project.subtitle[lang]}</p>
                </div>

                <div className="writing-row-arrow" aria-hidden="true">
                  <ArrowRight size={15} strokeWidth={1.6} />
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
