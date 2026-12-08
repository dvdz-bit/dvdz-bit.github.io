import { PHOTO_JOURNAL, UI_COPY, type Lang, type PhotoChapter, type PhotoItem } from '../data/content'

interface FieldJournalProps {
  lang: Lang
  activeChapter: PhotoChapter
  onChangeChapter: (chapter: PhotoChapter) => void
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
  onChangeChapter,
  onSelectPhoto,
}: FieldJournalProps) {
  const copy = UI_COPY.journal

  const filtered =
    activeChapter === 'all'
      ? PHOTO_JOURNAL
      : PHOTO_JOURNAL.filter((item) => item.chapter === activeChapter)

  // Curated 8-row magazine essay structure for All (23 photos):
  // Row 1 (2 wide 4:3) + Row 2 (3 4:3) + Row 3 (3 vertical 3:4) + Row 4 (3 4:3 HK trilogy)
  // + Row 5 (3 4:3 Rockies summer) + Row 6 (3 vertical 3:4) + Row 7 (3 4:3 Travels) + Row 8 (3 4:3 closing) = 23
  const isAll = activeChapter === 'all'

  return (
    <section id="journal" className="section-block section-journal">
      <div className="container">
        <div className="section-top journal-top">
          <div>
            <div className="section-heading-group">
              <span className="section-index">{copy.index}</span>
              <h2 className="section-title">{copy.title[lang]}</h2>
            </div>
            <p className="journal-lead">{copy.lead[lang]}</p>
          </div>

          <div className="journal-controls">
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
            <span className="journal-hint">{copy.clickHint[lang]}</span>
          </div>
        </div>

        {isAll ? (
          <div className="journal-essay">
            {/* Row 1: Two wide signature openers */}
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

            {/* Row 2: Three Rockies winter & mountain pass frames */}
            <div className="journal-row-3">
              {PHOTO_JOURNAL.slice(2, 5).map((photo) => (
                <PhotoFigure
                  key={photo.id}
                  photo={photo}
                  lang={lang}
                  onSelect={onSelectPhoto}
                  aspectClass="ratio-4x3"
                />
              ))}
            </div>

            {/* Row 3: Vertical Studies Triptych I (3:4 portraits) */}
            <div className="journal-diptych-block">
              <div className="diptych-header">{copy.triptychOneLabel[lang]}</div>
              <div className="journal-row-triptych">
                {PHOTO_JOURNAL.slice(5, 8).map((photo) => (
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

            {/* Row 4: Hong Kong Noon · Storm · Night Trilogy */}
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

            {/* Row 5: Rockies Summer Valleys & Lakes */}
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

            {/* Row 6: Vertical Studies Triptych II (3:4 portraits) */}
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

            {/* Row 7: Travels, Heritage & Minimalism */}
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

            {/* Row 8: Closing Horizon */}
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
