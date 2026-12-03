import { Link } from 'react-router-dom'
import { lenis } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const up = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))
  return (
    <footer className="px-5 sm:px-10 py-8 bg-[#0068e8] text-white/80 text-sm">
      <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
        <div className="flex items-center gap-3"><img src="/assets/footer-avatar.jpg" alt="" className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-white/40" /><span>© {new Date().getFullYear()} Mouhamed Amine Paré — Amine.Dev · Bobo-Dioulasso, Burkina Faso</span></div>
        <nav className="flex gap-5 font-mono text-xs uppercase tracking-widest">
          <Link to="/projets" className="hover:text-gold">{t('Projets', 'Projects')}</Link>
          <a href="https://amine-digital-services.vercel.app" target="_blank" rel="noreferrer" className="hover:text-gold">Amine Digital</a>
          <a href="https://github.com/aminepare931-source" target="_blank" rel="noreferrer" className="hover:text-gold">GitHub</a>
          <button onClick={up} className="hover:text-gold">{t('Haut ↑', 'Top ↑')}</button>
        </nav>
      </div>
    </footer>
  )
}
