import { useCallback, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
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
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  const [ready, setReady] = useState(false)
  const done = useCallback(() => setReady(true), [])
  useEffect(() => { prefetchProjects() }, [])
  return (
    <LanguageProvider>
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
              <Route path="/a-propos" element={<Navigate to="/#about" replace />} />
              <Route path="/competences" element={<Navigate to="/#skills" replace />} />
              <Route path="/parcours" element={<Navigate to="/#journey" replace />} />
              <Route path="/galerie" element={<Navigate to="/#galerie" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  )
}
