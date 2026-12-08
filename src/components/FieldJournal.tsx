import { useState } from 'react'
import { ChevronDown, ChevronUp, Grid2x2, Map as MapIcon } from 'lucide-react'
import { PHOTO_JOURNAL, UI_COPY, type Lang, type PhotoChapter, type PhotoItem } from '../data/content'
import { FootprintMap } from './FootprintMap'
import { Reveal } from './Reveal'

export type JournalViewMode = 'grid' | 'map'

interface FieldJournalProps {
  lang: Lang
  activeChapter: PhotoChapter
  viewMode: JournalViewMode
  onChangeChapter: (chapter: PhotoChapter) => void
  onChangeViewMode: (mode: JournalViewMode) => void
  onSelectPhoto: (photo: PhotoItem) => void
}

function PhotoFigure({
  photo,
  lang,
  onSelect,
  aspectClass,
}: {
  photo: PhotoItem
  lang: Lang
  onSelect: (p: PhotoItem) => void
  aspectClass: 'ratio-4x3' | 'ratio-3x4'
}) {
  return (
    <figure className="journal-figure">
      <button
        type="button"
        className={`journal-frame ${aspectClass}`}
        onClick={() => onSelect(photo)}
        aria-label={`${photo.title[lang]} — ${photo.location[lang]}`}
      >
        <img
          src={photo.src}
          alt={`${photo.title[lang]} — ${photo.location[lang]}`}
          className="editorial-photo"
          loading="lazy"
        />
      </button>
      <figcaption className="journal-caption">
        <div className="journal-caption-top">
          <span className="journal-location">{photo.location[lang]}</span>
          <span className="journal-tag">{photo.tag[lang]}</span>
        </div>
        <div className="journal-title">{photo.title[lang]}</div>
      </figcaption>
    </figure>
  )
}

export function FieldJournal({
  lang,
  activeChapter,
  viewMode,
  onChangeChapter,
  onChangeViewMode,
  onSelectPhoto,
}: FieldJournalProps) {
  const [expanded, setExpanded] = useState(false)
  const copy = UI_COPY.journal

  const filtered =
    activeChapter === 'all'
      ? PHOTO_JOURNAL
      : PHOTO_JOURNAL.filter((item) => item.chapter === activeChapter)

  const isAll = activeChapter === 'all'

  return (
    <section id="journal" className="section-block section-journal">
      <div className="container">
        <Reveal>
          <div className="section-top journal-top">
            <div>
              <div className="section-heading-group">
                <span className="section-index">{copy.index}</span>
                <h2 className="section-title">{copy.title[lang]}</h2>
              </div>
              <p className="journal-lead">{copy.lead[lang]}</p>
            </div>

            <div className="journal-controls">
              <div className="journal-controls-row">
                {viewMode === 'grid' && (
                  <div className="filter-tabs" role="tablist" aria-label={copy.title[lang]}>
                    {copy.filters.map((tab) => {
                      const isActive = activeChapter === tab.key
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`filter-tab ${isActive ? 'active' : ''}`}
                          onClick={() => onChangeChapter(tab.key)}
                        >
                          {tab.label[lang]}
                        </button>
                      )
                    })}
                  </div>
                )}

                <div
                  className="view-mode-switch"
                  role="group"
                  aria-label={lang === 'zh' ? '画廊与地图模式切换' : 'Gallery or Map view'}
                >
                  <button
                    type="button"
                    className={`view-mode-btn ${viewMode === 'grid' ? 'active' : ''}`}
                    onClick={() => onChangeViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                  >
                    <Grid2x2 size={13} strokeWidth={1.7} aria-hidden="true" />
                    <span>{lang === 'zh' ? '画廊' : 'Gallery'}</span>
                  </button>
                  <button
                    type="button"
                    className={`view-mode-btn ${viewMode === 'map' ? 'active' : ''}`}
                    onClick={() => onChangeViewMode('map')}
                    aria-pressed={viewMode === 'map'}
                  >
                    <MapIcon size={13} strokeWidth={1.7} aria-hidden="true" />
                    <span>{lang === 'zh' ? '地图' : 'Map'}</span>
                  </button>
                </div>
              </div>

              {viewMode === 'grid' && (
                <span className="journal-hint">{copy.clickHint[lang]}</span>
              )}
            </div>
          </div>
        </Reveal>

        {viewMode === 'map' ? (
          <FootprintMap lang={lang} onSelectPhoto={onSelectPhoto} />
        ) : isAll ? (
          <div className="journal-essay">
            {/* Curated Row 1 (2 wide 4:3): Lantau Cloud Waterfall + Moraine Lake */}
            <Reveal>
              <div className="journal-row-2">
                {PHOTO_JOURNAL.slice(0, 2).map((photo) => (
                  <PhotoFigure
                    key={photo.id}
                    photo={photo}
                    lang={lang}
                    onSelect={onSelectPhoto}
                    aspectClass="ratio-4x3"
                  />
                ))}
              </div>
            </Reveal>

            {/* Curated Row 2 (3 Portrait 3:4 Triptych I): HK Dusk · Lake Louise Cabin · Assiniboine */}
            <Reveal delayMs={40}>
              <div className="journal-diptych-block">
                <div className="diptych-header">{copy.triptychOneLabel[lang]}</div>
                <div className="journal-row-triptych">
                  {PHOTO_JOURNAL.slice(2, 5).map((photo) => (
                    <PhotoFigure
                      key={photo.id}
                      photo={photo}
                      lang={lang}
                      onSelect={onSelectPhoto}
                      aspectClass="ratio-3x4"
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Curated Row 3 (3 landscape 4:3): Hong Kong Noon · Storm · Night Trilogy */}
            <Reveal delayMs={60}>
              <div className="journal-row-3">
                {PHOTO_JOURNAL.slice(5, 8).map((photo) => (
                  <PhotoFigure
                    key={photo.id}
                    photo={photo}
                    lang={lang}
                    onSelect={onSelectPhoto}
                    aspectClass="ratio-4x3"
                  />
                ))}
              </div>
            </Reveal>

            {expanded && (
              <>
                <Reveal>
                  <div className="journal-row-3">
                    {PHOTO_JOURNAL.slice(8, 11).map((photo) => (
                      <PhotoFigure
                        key={photo.id}
                        photo={photo}
                        lang={lang}
                        onSelect={onSelectPhoto}
                        aspectClass="ratio-4x3"
                      />
                    ))}
                  </div>
                </Reveal>

                <Reveal delayMs={40}>
                  <div className="journal-row-3">
                    {PHOTO_JOURNAL.slice(11, 14).map((photo) => (
                      <PhotoFigure
                        key={photo.id}
                        photo={photo}
                        lang={lang}
                        onSelect={onSelectPhoto}
                        aspectClass="ratio-4x3"
                      />
                    ))}
                  </div>
                </Reveal>

                <Reveal delayMs={40}>
                  <div className="journal-diptych-block">
                    <div className="diptych-header">{copy.triptychTwoLabel[lang]}</div>
                    <div className="journal-row-triptych">
                      {PHOTO_JOURNAL.slice(14, 17).map((photo) => (
                        <PhotoFigure
                          key={photo.id}
                          photo={photo}
                          lang={lang}
                          onSelect={onSelectPhoto}
                          aspectClass="ratio-3x4"
                        />
                      ))}
                    </div>
                  </div>
                </Reveal>

                <Reveal delayMs={40}>
                  <div className="journal-row-3">
                    {PHOTO_JOURNAL.slice(17, 20).map((photo) => (
                      <PhotoFigure
                        key={photo.id}
                        photo={photo}
                        lang={lang}
                        onSelect={onSelectPhoto}
                        aspectClass="ratio-4x3"
                      />
                    ))}
                  </div>
                </Reveal>

                <Reveal delayMs={40}>
                  <div className="journal-row-3">
                    {PHOTO_JOURNAL.slice(20, 23).map((photo) => (
                      <PhotoFigure
                        key={photo.id}
                        photo={photo}
                        lang={lang}
                        onSelect={onSelectPhoto}
                        aspectClass="ratio-4x3"
                      />
                    ))}
                  </div>
                </Reveal>
              </>
            )}

            <div className="journal-expand-wrap">
              <button
                type="button"
                className="journal-expand-btn"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
              >
                <span>{expanded ? copy.collapseBtn[lang] : copy.showAllBtn[lang]}</span>
                {expanded ? (
                  <ChevronUp size={15} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <ChevronDown size={15} strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="journal-filtered-grid">
            {filtered.map((photo) => (
              <PhotoFigure
                key={photo.id}
                photo={photo}
                lang={lang}
                onSelect={onSelectPhoto}
                aspectClass="ratio-4x3"
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
