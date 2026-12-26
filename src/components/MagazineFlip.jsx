import { useEffect, useRef, useState } from 'react'
import portrait from '../assets/meenal.webp'
import './Magazine.css'
import './MagazineDesk.css'
import './MagazineFlip.css'

const pages = [
  'Inside this edition.',
  'About me',
  'Education',
  'Projects',
  'Learnings',
  'Connect',
]

const motionPreference = '(prefers-reduced-motion: reduce)'

function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia(motionPreference).matches
}

function PageContent({ number, previews, onGo, locked, headingRef }) {
  const title = pages[number]
  const isIndex = number === 0

  return (
    <>
      <h1 ref={headingRef} tabIndex={-1}>{title}</h1>

      {isIndex ? (
        <nav className="magazine-contents" aria-label="Magazine contents">
          {pages.slice(1).map((chapter, index) => (
            <button
              key={chapter}
              type="button"
              disabled={locked}
              onClick={() => onGo(index + 1)}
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
          disabled={locked || isIndex}
          onClick={() => onGo(number - 1)}
        >
          ← Previous
        </button>
        <button
          type="button"
          disabled={locked || isIndex}
          onClick={() => onGo(0)}
        >
          Index
        </button>
        <button
          type="button"
          disabled={locked || number === pages.length - 1}
          onClick={() => onGo(number + 1)}
        >
          Next →
        </button>
      </nav>
    </>
  )
}

function Magazine({ page, onSelect, previews = {} }) {
  const target = Math.max(0, pages.indexOf(page))
  const headingRef = useRef(null)
  const [reduced, setReduced] = useState(prefersReducedMotion)
  const [opening, setOpening] = useState(() => !reduced)
  const [shown, setShown] = useState(() => reduced ? target : 0)

  const turning = !opening && !reduced && shown !== target
  const busy = opening || turning
  const forward = target > shown
  const next = shown + Math.sign(target - shown)
  const basePage = reduced ? target : turning && forward ? next : shown
  const sheetPage = forward ? shown : next
  const duration = Math.abs(target - shown) > 1 ? 340 : 540

  useEffect(() => {
    const preference = window.matchMedia(motionPreference)
    const update = event => {
      setReduced(event.matches)
      if (event.matches) setOpening(false)
    }
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reduced) {
      setShown(target)
      return
    }

    if (!busy) {
      headingRef.current?.focus({ preventScroll: true })
      return
    }

    // Fallback for interrupted animations
    const timer = window.setTimeout(() => {
      if (opening) setOpening(false)
      else setShown(next)
    }, opening ? 1800 : duration + 160)

    return () => window.clearTimeout(timer)
  }, [opening, busy, reduced, target, shown, next, duration])

  function goTo(number) {
    if (!busy && number >= 0 && number < pages.length) {
      onSelect(pages[number])
    }
  }

  function handleAnimationEnd(event) {
    const name = event.animationName
    if (opening && (name === 'turn-cover' || name === 'mobile-cover')) {
      setOpening(false)
    }
    if (turning && (name === 'flip-sheet' || name === 'flip-mobile')) {
      setShown(next)
    }
  }

  return (
    <div
      className={`magazine-reader${opening ? ' opening-cover' : ''}${turning ? ' turning-page' : ''}`}
      aria-busy={busy}
    >
      <div className="magazine-spread" onAnimationEnd={handleAnimationEnd}>
        <div className="magazine-leaf">
          <div className="magazine-left">
            <div>
              <p className="magazine-title">MEENAL.</p>
              <p className="magazine-edition">The Personal Edition</p>
            </div>
            <img src={portrait} alt="Meenal Joshi" width="734" height="1002" />
          </div>

          {opening && (
            <div className="magazine-cover" aria-hidden="true">
              <p className="magazine-title">MEENAL.</p>
              <p className="magazine-edition">The Personal Edition</p>
            </div>
          )}
        </div>

        <div className="magazine-right">
          <PageContent
            number={basePage}
            previews={previews}
            onGo={goTo}
            locked={busy}
            headingRef={headingRef}
          />
        </div>

        {turning && (
          <div
            key={`${shown}-${next}`}
            className={`flip-sheet${forward ? '' : ' flip-backward'}`}
            style={{ '--flip-time': `${duration}ms` }}
            aria-hidden="true"
          >
            <div className="magazine-right flip-face">
              <PageContent
                number={sheetPage}
                previews={previews}
                onGo={goTo}
                locked
              />
            </div>
            <div className="flip-reverse" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Magazine
