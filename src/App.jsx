import { useState } from 'react'
import StudioHeader from './components/StudioHeader'
import StudyRoom from './components/StudyRoom'
import './App.css'

function App() {
  const [page, setPage] = useState(null)
  const isOpen = page !== null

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
        isOpen={isOpen}
        onToggle={() => setPage(isOpen ? null : 'Inside this edition.')}
      />

      <main>
        {!isOpen && <StudyRoom onSelect={setPage} />}

        <section id="magazine-preview" hidden={!isOpen}>
          <h1>{page}</h1>
          <p>{previews[page]}</p>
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