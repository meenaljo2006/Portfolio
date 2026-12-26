import { useRef, useState } from 'react'
import StudioHeader from './components/StudioHeader'
import StudyRoom from './components/StudyRoom'
import Magazine from './components/Magazine'
import './App.css'


function App() {
  const [page, setPage] = useState(null)
  const isOpen = page !== null

  const mainRef = useRef(null)
  const [camera, setCamera] = useState(null)
  const indexPage = 'Inside this edition.'

  function openPage(nextPage) {
    if (camera) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const viewport = mainRef.current?.querySelector('.room-viewport')
    const scene = mainRef.current?.querySelector('.room-scene')

    if (nextPage !== indexPage || reduceMotion || !viewport || !scene) {
      setPage(nextPage)
      return
    }

    viewport.scrollIntoView({ block: 'center', behavior: 'instant' })

    const view = viewport.getBoundingClientRect()
    const room = scene.getBoundingClientRect()

    // Blue book ka center, poori room image ke relative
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

  const previews = {
    'Inside this edition.': 'About me · Projects · Learnings',
    'About me': 'I’m Meenal Joshi, a Computer Science student exploring data science and AI.',
    Projects: 'E-commerce Delivery Intelligence and DevOnboard.ai',
    Learnings: 'Why I trained my delivery model on older orders and tested it on newer ones.',
    Education: 'Computer Science and Engineering · Data Science and AI',
    Connect: 'Find me on GitHub: @meenaljo2006',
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
        className={camera ? 'zooming-to-book' : undefined}
        style={camera ?? undefined}
        onAnimationEnd={finishZoom}
      >
        {!isOpen && <StudyRoom onSelect={openPage} />}

        <section id="magazine-preview" hidden={!isOpen}>
          {isOpen && (
            <Magazine page={page} onSelect={setPage} previews={previews} />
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
                href="PASTE_YOUR_LINKEDIN_PROFILE_URL_HERE"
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