import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Award, Sun, Moon, User, Briefcase, FolderGit2, Code2, Route, Camera, Mail } from 'lucide-react'
import { gsap, lenis, scrollToId } from '../lib/motion'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

const DIGITAL = 'https://amine-digital-services.vercel.app'

export default function Nav() {
  const { t, lang, toggleLang } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const nav = useNavigate()
  const loc = useLocation()

  const links = [
    { id: 'a-propos', label: t('À propos', 'About'), to: '/a-propos', Ic: User },
    { id: 'services', label: 'Services', to: '/#services', Ic: Briefcase },
    { id: 'projets', label: t('Projets', 'Projects'), to: '/projets', Ic: FolderGit2 },
    { id: 'competences', label: t('Compétences', 'Skills'), to: '/competences', Ic: Code2 },
    { id: 'parcours', label: t('Parcours', 'Journey'), to: '/parcours', Ic: Route },
    { id: 'certifications', label: 'Certifications', to: '/certifications', Ic: Award },
    { id: 'galerie', label: t('Galerie', 'Gallery'), to: '/galerie', Ic: Camera },
    { id: 'contact', label: 'Contact', to: '/contact', Ic: Mail },
  ]

  useEffect(() => {
    let last = 0
    const on = () => { const y = window.scrollY; setHidden(y > last && y > 400 && !open); last = y }
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [open])

  useEffect(() => { setOpen(false) }, [loc.pathname, loc.hash])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (open) {
        lenis?.stop()
        gsap.to(menu.current, { clipPath: 'circle(150% at calc(100% - 44px) 36px)', duration: 0.9, ease: 'power3.inOut' })
        gsap.fromTo('.mn-w', { yPercent: 110 }, { yPercent: 0, stagger: 0.07, duration: 0.8, ease: 'power4.out', delay: 0.3 })
      } else {
        lenis?.start()
        gsap.to(menu.current, { clipPath: 'circle(0% at calc(100% - 44px) 36px)', duration: 0.7, ease: 'power3.inOut' })
      }
    }, menu)
    return () => ctx.revert()
  }, [open])

  const go = (to: string, id: string) => (e: React.MouseEvent) => {
    e.preventDefault(); setOpen(false)
    if (to.startsWith('/#') && loc.pathname === '/') { setTimeout(() => scrollToId(id), 300) }
    else nav(to)
  }

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[100] flex items-center justify-between px-5 sm:px-8 py-4 transition-transform duration-500 ${hidden ? '-translate-y-full' : ''}`}>
        <Link to="/" className="flex items-center gap-2.5 font-display font-bold text-lg tracking-tight">
          <img src="/assets/logo.png" alt="" className="w-9 h-9 rounded-full object-cover ring-1 ring-line bg-white" />
          <span>AMINE<span className="text-gold">.</span>DEV</span>
        </Link>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} aria-label={t('Changer de thème', 'Switch theme')} className="w-9 h-9 flex items-center justify-center rounded-full border border-line bg-bg/60 backdrop-blur hover:border-gold transition-colors">{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button>
          <button onClick={toggleLang} className="font-mono text-xs px-3 py-2 rounded-full border border-line bg-bg/60 backdrop-blur hover:border-gold transition-colors">{lang.toUpperCase()}</button>
          <Magnetic strength={0.25}>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="relative z-[140] flex items-center gap-2 px-4 py-2 rounded-full bg-gold text-ongold font-semibold text-sm">
              <span className="relative w-4 h-3 block">
                <i className={`absolute left-0 right-0 h-[2px] bg-ongold transition-all ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
                <i className={`absolute left-0 right-0 h-[2px] bg-ongold transition-all ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
              </span>
              {open ? t('Fermer', 'Close') : 'Menu'}
            </button>
          </Magnetic>
        </div>
      </header>

      <div ref={menu} className="fixed inset-0 z-[130] bg-bg flex flex-col justify-center px-6 sm:px-14" style={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)' }}>
        <div className="absolute inset-0 grid-bg opacity-60" />
        <nav className="relative flex flex-col gap-1">
          {links.map((l, i) => (
            <a key={l.id} href={l.to} onClick={go(l.to, l.id)} className="group flex items-baseline gap-4 font-display font-bold text-[clamp(30px,7vw,72px)] leading-[1.02] tracking-tight">
              <span className="font-mono text-xs text-gold">0{i + 1}</span><l.Ic size={26} className="text-gold shrink-0 self-center" />
              <span className="w-mask"><span className="mn-w w-in"><span className="inline-block group-hover:text-gold group-hover:translate-x-3 transition-all duration-300">{l.label}</span></span></span>
            </a>
          ))}
        </nav>
        <div className="relative mt-10 flex flex-wrap items-center gap-4 text-sm text-muted">
          <a href={DIGITAL} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-gold/50 text-gold">AMINE DIGITAL ↗</a>
          <span>Bobo-Dioulasso · Burkina Faso</span>
        </div>
      </div>
    </>
  )
}
