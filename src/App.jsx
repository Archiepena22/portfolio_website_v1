import { useEffect, useState } from 'react'
import './App.css'
import profileImg from './assets/hero.png'
import AboutSection from './components/AboutSection'
import AmbientDecor from './components/AmbientDecor'
import ContactSection from './components/ContactSection'
import EducationSection from './components/EducationSection'
import HeroSection from './components/HeroSection'
import NewDesignPage from './components/NewDesignPage'
import ProjectsSection from './components/ProjectsSection'
import { education, focusAreas, metrics, navigationLinks, projects } from './data/portfolioData'

function App() {
  const [page, setPage] = useState('portfolio')

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash === 'studio' || hash === 'portfolio') {
      setPage(hash)
    }
  }, [])

  useEffect(() => {
    window.location.hash = page
  }, [page])

  return (
    <div className="app-shell">
      <div className="page-switch">
        <button
          className={page === 'portfolio' ? 'page-switch__btn is-active' : 'page-switch__btn'}
          type="button"
          onClick={() => setPage('portfolio')}
        >
          Portfolio Page
        </button>
        <button
          className={page === 'studio' ? 'page-switch__btn is-active' : 'page-switch__btn'}
          type="button"
          onClick={() => setPage('studio')}
        >
          Studio Website
        </button>
      </div>

      {page === 'portfolio' ? (
        <main className="portfolio-shell">
          <AmbientDecor />
          <HeroSection image={profileImg} metrics={metrics} navigationLinks={navigationLinks} />
          <AboutSection focusAreas={focusAreas} />
          <EducationSection education={education} />
          <ProjectsSection projects={projects} />
          <ContactSection />
        </main>
      ) : (
        <NewDesignPage />
      )}
    </div>
  )
}

export default App
