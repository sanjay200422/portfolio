import React, { useState } from 'react'
import Header from './components/Header'
import Originals from './components/Originals'
import Projects from './components/Projects'
import VerticalFilms from './components/VerticalFilms'

function App() {
  const [activeSection, setActiveSection] = useState<'originals' | 'projects' | 'vertical'>('originals')

  return (
    <div className="min-h-screen bg-white">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      {activeSection === 'originals' && <Originals />}
      {activeSection === 'projects' && <Projects />}
      {activeSection === 'vertical' && <VerticalFilms />}
    </div>
  )
}

export default App
