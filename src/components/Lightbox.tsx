import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Lang, PhotoItem } from '../data/content'

interface LightboxProps {
  lang: Lang
  photos: PhotoItem[]
  activePhoto: PhotoItem | null
  onClose: () => void
  onSelectPhoto: (photo: PhotoItem) => void
}

export function Lightbox({
  lang,
  photos,
  activePhoto,
  onClose,
  onSelectPhoto,
}: LightboxProps) {
  useEffect(() => {
    if (!activePhoto) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const currentIdx = photos.findIndex((p) => p.id === activePhoto.id)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') {
        onSelectPhoto(photos[(currentIdx + 1) % photos.length])
      }
      if (e.key === 'ArrowLeft') {
        onSelectPhoto(photos[(currentIdx - 1 + photos.length) % photos.length])
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activePhoto, photos, onClose, onSelectPhoto])

  if (!activePhoto) return null

  const currentIdx = photos.findIndex((p) => p.id === activePhoto.id)
  const prevPhoto = photos[(currentIdx - 1 + photos.length) % photos.length]
  const nextPhoto = photos[(currentIdx + 1) % photos.length]

  const counterText = `${String(currentIdx + 1).padStart(2, '0')} / ${String(
    photos.length
  ).padStart(2, '0')}`

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.title[lang]}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="lightbox-topbar">
        <span className="lightbox-counter">
          {counterText} · {activePhoto.chapterLabel[lang]}
        </span>

        <button
          type="button"
          className="lightbox-close-btn"
          onClick={onClose}
          aria-label="Close photograph viewer"
        >
          <X size={18} strokeWidth={1.6} />
        </button>
      </div>

      <div className="lightbox-stage">
        <button
          type="button"
          className="lightbox-nav-btn"
          onClick={() => onSelectPhoto(prevPhoto)}
          aria-label="Previous photograph"
        >
          <ChevronLeft size={22} strokeWidth={1.6} />
        </button>

        <div className="lightbox-image-wrap">
          <img
            src={activePhoto.src}
            alt={`${activePhoto.title[lang]} — ${activePhoto.location[lang]}`}
            className="lightbox-image"
          />
        </div>

        <button
          type="button"
          className="lightbox-nav-btn"
          onClick={() => onSelectPhoto(nextPhoto)}
          aria-label="Next photograph"
        >
          <ChevronRight size={22} strokeWidth={1.6} />
        </button>
      </div>

      <div className="lightbox-footer">
        <div className="lightbox-meta">
          <span className="lightbox-location">{activePhoto.location[lang]}</span>
          <h3 className="lightbox-title">{activePhoto.title[lang]}</h3>
        </div>
        <p className="lightbox-story">{activePhoto.caption[lang]}</p>
      </div>
    </div>
  )
}
