import { useState } from 'react'
import StudioHeader from './components/StudioHeader'
import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <StudioHeader
        isOpen={isOpen}
        onToggle={() => setIsOpen(previous => !previous)}
      />

      <main>
        <section id="magazine-preview" hidden={!isOpen}>
          <h1>Inside this edition.</h1>
          <p>About · Education · Projects · Learnings</p>
        </section>
      </main>
    </>
  )
}

export default App