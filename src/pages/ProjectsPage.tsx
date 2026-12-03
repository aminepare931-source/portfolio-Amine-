import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchProjects, Project } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'
import MotionDesign from '../components/MotionDesign'
import Seo from '../components/Seo'
import { PAGE_SEO } from '../seoRoutes'

export default function ProjectsPage() {
  const { t } = useLanguage()
  const root = useRef<HTMLDivElement>(null)
  const [list, setList] = useState<Project[]>([])
  const [hover, setHover] = useState<string | null>(null)
  useEffect(() => { fetchProjects().then(setList) }, [])
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.pp-w', { yPercent: 115, stagger: 0.1, duration: 1, ease: 'power4.out' })
      gsap.utils.toArray<HTMLElement>('.pp-row').forEach((r) => gsap.from(r, { y: 50, opacity: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: r, start: 'top 90%' } }))
    }, root)
    return () => ctx.revert()
  }, [list])
  return (
    <div ref={root} className="px-5 sm:px-10 pt-32 pb-24 max-w-[1400px] mx-auto min-h-screen">
      <Seo path="/projets" {...PAGE_SEO['/projets']} />
      <h1 className="font-display font-bold tracking-tighter leading-[0.85] text-[clamp(60px,14vw,220px)] mb-16">
        <span className="w-mask block"><span className="pp-w w-in">{t('Projets', 'Work')}</span></span>
        <span className="w-mask block"><span className="pp-w w-in accent-serif">{t('réalisés', 'shipped')}</span></span>
      </h1>
      {list.map((p, i) => (
        <Link key={p.id} to={`/projets/${p.id}`} onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}
          className={`pp-row group relative flex flex-wrap items-center justify-between gap-4 py-8 border-t border-line transition-opacity ${hover && hover !== p.id ? 'opacity-35' : ''}`}>
          <span className="font-mono text-xs text-gold w-10">{String(i + 1).padStart(2, '0')}</span>
          <span className="font-display font-bold text-[clamp(32px,7vw,96px)] tracking-tighter leading-none flex-1 min-w-[60%] group-hover:translate-x-4 transition-transform duration-500">{p.name}</span>
          <span className="hidden md:flex gap-2">{p.tags.slice(0, 3).map((tg) => <i key={tg} className="not-italic px-3 py-1 rounded-full border border-line text-xs font-mono">{tg}</i>)}</span>
          <span className="w-12 h-12 rounded-full border border-line flex items-center justify-center group-hover:bg-gold group-hover:text-bg group-hover:border-gold transition-colors">↗</span>
          <span className="absolute left-0 bottom-0 h-[2px] w-0 group-hover:w-full transition-all duration-700" style={{ background: p.color || '#1a82ff' }} />
        </Link>
      ))}
      <div className="border-t border-line" />
      <div className="-mx-5 sm:-mx-10 mt-10"><MotionDesign /></div>
    </div>
  )
}
