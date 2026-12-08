import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchProjects, Project } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'
import MotionDesign from '../components/MotionDesign'
import Seo from '../components/Seo'
import { PAGE_SEO } from '../seoRoutes'
import { StatusBadge, statusMeta } from '../lib/status'
import { groupByLang } from '../lib/lang'

export default function ProjectsPage() {
  const { t } = useLanguage()
  const root = useRef<HTMLDivElement>(null)
  const [list, setList] = useState<Project[]>([])
  const [filter, setFilter] = useState<string>('all')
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
    <div ref={root} className="px-5 sm:px-10 pt-24 sm:pt-32 pb-12 sm:pb-24 max-w-[1400px] mx-auto min-h-screen">
      <Seo path="/projets" {...PAGE_SEO['/projets']} />
      <h1 className="font-display font-bold tracking-tighter leading-[0.85] text-[clamp(52px,14vw,220px)] mb-8 sm:mb-16">
        <span className="w-mask block"><span className="pp-w w-in">{t('Projets', 'Work')}</span></span>
        <span className="w-mask block"><span className="pp-w w-in accent-serif">{t('réalisés', 'shipped')}</span></span>
      </h1>
      <div className="flex flex-wrap gap-2 mb-8">
        {([['all', t('Tous', 'All'), '']] as [string, string, string][]).concat(['deployed', 'in_progress', 'paused', 'done'].map((k) => [k, statusMeta(k as Project['status'], t).label, statusMeta(k as Project['status'], t).dot] as [string, string, string])).map(([k, label, dot]) => {
          const n = k === 'all' ? list.length : list.filter((p) => statusMeta(p.status, t).key === k).length
          if (k !== 'all' && !n) return null
          return <button key={k} onClick={() => setFilter(k)} className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono border transition-colors ${filter === k ? 'bg-gold text-ongold border-gold' : 'border-line hover:border-gold'}`}>{dot && <i className="w-2 h-2 rounded-full" style={{ background: dot }} />}{label} ({n})</button>
        })}
      </div>
      {groupByLang(list.filter((p) => filter === 'all' || statusMeta(p.status, t).key === filter)).map((g) => (
        <section key={g.lang.key} className="mb-10 sm:mb-16">
          <div className="pp-row flex items-center gap-3 mb-2">
            <i className="w-3 h-3 rounded-full" style={{ background: g.lang.color }} />
            <h2 className="font-display font-bold text-2xl sm:text-4xl tracking-tight">{g.lang.label}</h2>
            <span className="font-mono text-xs text-muted">{g.items.length} {t(g.items.length > 1 ? 'projets' : 'projet', g.items.length > 1 ? 'projects' : 'project')}</span>
          </div>
          <div className="group/list">{g.items.map((p, i) => (
            <Link key={p.id} to={`/projets/${p.id}`}
              className="pp-row group relative flex flex-wrap items-center justify-between gap-4 py-6 sm:py-8 border-t border-line transition-opacity [@media(hover:hover)]:group-hover/list:opacity-40 [@media(hover:hover)]:hover:!opacity-100">
              <span className="font-mono text-xs text-gold w-10">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display font-bold text-[clamp(28px,6vw,80px)] tracking-tighter leading-none flex-1 min-w-[60%] group-hover:translate-x-4 transition-transform duration-500">{p.name}</span>
              <StatusBadge status={p.status} t={t} className="hidden sm:inline-flex" />
              <span className="hidden md:flex gap-2">{p.tags.slice(0, 3).map((tg) => <i key={tg} className="not-italic px-3 py-1 rounded-full border border-line text-xs font-mono">{tg}</i>)}</span>
              <span className="w-12 h-12 rounded-full border border-line flex items-center justify-center group-hover:bg-gold group-hover:text-ongold group-hover:border-gold transition-colors">↗</span>
              <span className="absolute left-0 bottom-0 h-[2px] w-0 group-hover:w-full transition-all duration-700" style={{ background: p.color || '#1a82ff' }} />
            </Link>
          ))}</div>
        </section>
      ))}
      <div className="border-t border-line" />
      <div className="-mx-5 sm:-mx-10 mt-10"><MotionDesign /></div>
    </div>
  )
}
