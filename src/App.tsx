import { ThemeProvider } from './context/ThemeContext'
import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import { prefetchProjects } from './lib/supabase'
import Smooth from './components/motion/Smooth'
import Cursor from './components/motion/Cursor'
import Progress from './components/motion/Progress'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ParcoursPage from './pages/ParcoursPage'
import CertificationsPage from './pages/CertificationsPage'
import GaleriePage from './pages/GaleriePage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useEffect(() => { prefetchProjects() }, [])
  return (
    <ThemeProvider><LanguageProvider>
      <Router>
        <div className="noise">
          <Smooth />
          <Cursor />
          <Progress />
          {!ready && <Loader onDone={done} />}
          <Nav />
          <main>
            <Routes>
              <Route path="/" element={<Home ready={ready} />} />
              <Route path="/projets" element={<ProjectsPage />} />
              <Route path="/projets/:id" element={<ProjectDetailPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/a-propos" element={<AboutPage />} />
              <Route path="/competences" element={<SkillsPage />} />
              <Route path="/parcours" element={<ParcoursPage />} />
              <Route path="/certifications" element={<CertificationsPage />} />
              <Route path="/galerie" element={<GaleriePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider></ThemeProvider>
  )
}
