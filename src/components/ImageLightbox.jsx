import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export default function ImageLightbox({ gallery, onClose, onNavigate }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)
  const screenshot = gallery.screenshots[gallery.index]

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowLeft' && gallery.screenshots.length > 1) {
      event.preventDefault()
      onNavigate(-1)
    } else if (event.key === 'ArrowRight' && gallery.screenshots.length > 1) {
      event.preventDefault()
      onNavigate(1)
    } else if (event.key === 'Tab') {
      const focusable = dialogRef.current?.querySelectorAll('button:not(:disabled)')
      if (!focusable?.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  return (
    <div
      className="lightbox-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="image-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={`${gallery.projectName} screenshot gallery`}
        ref={dialogRef}
        onKeyDown={handleKeyDown}
      >
        <button className="lightbox-close" type="button" ref={closeButtonRef} onClick={onClose} aria-label="Close image preview">
          <X size={21} aria-hidden="true" />
        </button>
        {gallery.screenshots.length > 1 && (
          <>
            <button className="lightbox-arrow lightbox-previous" type="button" onClick={() => onNavigate(-1)} aria-label="Previous screenshot">
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button className="lightbox-arrow lightbox-next" type="button" onClick={() => onNavigate(1)} aria-label="Next screenshot">
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </>
        )}
        <figure className="lightbox-figure">
          <img src={screenshot.src} alt={screenshot.alt} />
          <figcaption>
            <span>{gallery.projectName}</span>
            <span>{gallery.index + 1} / {gallery.screenshots.length}</span>
          </figcaption>
        </figure>
      </section>
    </div>
  )
}
