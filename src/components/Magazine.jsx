import { useEffect, useRef, useState } from 'react'
import portrait from '../assets/meenal.webp'
import './Magazine.css'
import './MagazineDesk.css'

const pages = [
  'Inside this edition.',
  'About me',
  'Education',
  'Projects',
  'Learnings',
  'Connect',
]

function Magazine({ page, onSelect, previews = {} }) {
  const current = Math.max(0, pages.indexOf(page))
  const title = pages[current]
  const isIndex = current === 0
  const isLast = current === pages.length - 1
  const headingRef = useRef(null)

  // Only play the cover animation when the magazine first opens at its index.
  const [opening, setOpening] = useState(() =>
    isIndex &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    if (!opening) {
      headingRef.current?.focus({ preventScroll: true })
      return
    }

    // Unlock the reader if an animation is interrupted or disabled.
    const timer = window.setTimeout(() => setOpening(false), 1800)
    return () => window.clearTimeout(timer)
  }, [opening, title])

  function finishOpening(event) {
    if (event.animationName === 'turn-cover' ||
        event.animationName === 'mobile-cover') {
      setOpening(false)
    }
  }

  function goTo(index) {
    if (!opening && index >= 0 && index < pages.length) {
      onSelect(pages[index])
    }
  }

  return (
    <div className={`magazine-reader${opening ? ' opening-cover' : ''}`}>
      <div className="magazine-spread" onAnimationEnd={finishOpening}>
        <div className="magazine-leaf">
          <div className="magazine-left">
            <div>
              <p className="magazine-title">MEENAL.</p>
              <p className="magazine-edition">The Personal Edition</p>
            </div>

            <img
              src={portrait}
              alt="Meenal Joshi"
              width="734"
              height="1002"
            />
          </div>

          {opening && (
            <div className="magazine-cover" aria-hidden="true">
              <p className="magazine-title">MEENAL.</p>
              <p className="magazine-edition">The Personal Edition</p>
            </div>
          )}
        </div>

        <div className="magazine-right">
          <h1 ref={headingRef} tabIndex={-1}>{title}</h1>

          {isIndex ? (
            <nav className="magazine-contents" aria-label="Magazine contents">
              {pages.slice(1).map((chapter, index) => (
                <button
                  key={chapter}
                  type="button"
                  disabled={opening}
                  onClick={() => goTo(index + 1)}
                >
                  <span>{chapter}</span>
                  <span aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </nav>
          ) : (
            <p className="magazine-copy">{previews[title]}</p>
          )}

          <nav className="magazine-nav" aria-label="Page navigation">
            <button
              type="button"
              disabled={opening || isIndex}
              onClick={() => goTo(current - 1)}
            >
              ← Previous
            </button>

            <button
              type="button"
              disabled={opening || isIndex}
              onClick={() => goTo(0)}
            >
              Index
            </button>

            <button
              type="button"
              disabled={opening || isLast}
              onClick={() => goTo(current + 1)}
            >
              Next →
            </button>
          </nav>
        </div>
      </div>
    </div>
  )
}

export default Magazine
