/**
 * Controls the transition between the study room and the magazine.
 * Tracks the selected chapter and handles the zoom into the blue book.
 */

import { useRef, useState } from 'react'
import StudioHeader from './components/StudioHeader'
import StudyRoom from './components/StudyRoom'
import Magazine from './components/MagazineDiary'
import './App.css'

const indexPage = 'Inside this edition.'
const linkedinUrl = 'https://www.linkedin.com/in/meenaljoshi2006/'

function App() {
  const [page, setPage] = useState(null)
  const [playIntro, setPlayIntro] = useState(true)
  const [camera, setCamera] = useState(null)
  const mainRef = useRef(null)
  const isOpen = page !== null

  function openPage(nextPage) {
    if (camera) return
    setPlayIntro(false)

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const viewport = mainRef.current?.querySelector('.room-viewport')
    const scene = mainRef.current?.querySelector('.room-scene')

    if (nextPage !== indexPage || reduceMotion || !viewport || !scene) {
      setPage(nextPage)
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }

    viewport.scrollIntoView({ block: 'center', behavior: 'instant' })

    const view = viewport.getBoundingClientRect()
    const room = scene.getBoundingClientRect()

    // Blue book's center relative to the room image.
    const bookX = room.left + room.width * 0.80
    const bookY = room.top + room.height * 0.67

    setCamera({
      '--book-dx': `${view.left + view.width / 2 - bookX}px`,
      '--book-dy': `${view.top + view.height / 2 - bookY}px`,
      '--book-scale': Math.max(1, (view.width * 0.66) / (room.width * 0.17)),
    })
  }

  function closeMagazine() {
    setCamera(null)
    setPage(null)
  }

  function finishZoom(event) {
    if (event.animationName !== 'zoom-to-book' || !camera) return

    setCamera(null)
    setPage(indexPage)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <StudioHeader
        isOpen={isOpen || Boolean(camera)}
        onToggle={() => {
          if (isOpen || camera) closeMagazine()
          else openPage(indexPage)
        }}
      />

      <main
        ref={mainRef}
        className={camera ? 'zooming-to-book' : playIntro && !isOpen ? 'study-enter' : undefined}
        style={camera ?? undefined}
        onAnimationEnd={finishZoom}
      >
        {!isOpen && <StudyRoom onSelect={openPage} />}

        <section id="magazine-preview" hidden={!isOpen}>
          {isOpen && (
            <Magazine
              page={page}
              onSelect={setPage}
              linkedinUrl={linkedinUrl}
            />
          )}
        </section>
      </main>

      {!isOpen && (
        <footer className="studio-footer">
          <div className="studio-footer-inner">
            <span>MEENAL JOSHI · COMPUTER SCIENCE &amp; AI</span>
            <nav className="studio-footer-links" aria-label="Social profiles">
              <a
                href="https://github.com/meenaljo2006"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </nav>
          </div>
        </footer>
      )}
    </>
  )
}

export default App
