import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchProjects, localizeProject, Project } from '../lib/supabase'
import { FEATURED_PROJECTS } from '../data/projectsData'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from '../components/motion/Magnetic'
import Seo from '../components/Seo'
import { StatusBadge } from '../lib/status'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const { t, lang } = useLanguage()
  const root = useRef<HTMLDivElement>(null)
  const [all, setAll] = useState<Project[]>(FEATURED_PROJECTS as unknown as Project[])
  useEffect(() => { fetchProjects().then(setAll) }, [])
  const i = all.findIndex((p) => p.id === id)
  const p = all[i] ? localizeProject(all[i], lang) : all[i]
  const next = all[(i + 1) % all.length]

  useLayoutEffect(() => {
    if (prefersReduced() || !p) return
    const ctx = gsap.context(() => {
      gsap.from('.pd-w', { yPercent: 115, stagger: 0.1, duration: 1, ease: 'power4.out' })
      gsap.from('.pd-f', { y: 30, opacity: 0, stagger: 0.08, duration: 0.7, delay: 0.5 })
      gsap.utils.toArray<HTMLElement>('.pd-r').forEach((r) => gsap.from(r, { y: 50, opacity: 0, duration: 0.8, scrollTrigger: { trigger: r, start: 'top 88%' } }))
    }, root)
    return () => ctx.revert()
  }, [p?.id])

  if (!p) return <div className="min-h-screen flex flex-col items-center justify-center gap-4"><div className="font-display text-5xl font-bold">404</div><Link to="/projets" className="text-gold">← {t('Retour aux projets', 'Back to projects')}</Link></div>

  return (
    <div ref={root} className="min-h-screen pb-20">
      <Seo path={`/projets/${p.id}`} title={`${p.name} — Amine.Dev`} description={p.tagline || p.description} />
      <div className="relative px-5 sm:px-10 pt-28 sm:pt-36 pb-10 sm:pb-16 overflow-hidden" style={{ background: `radial-gradient(ellipse 70% 80% at 80% 0%, ${p.color || '#1a82ff'}55, transparent 70%)` }}>
        <Link to="/projets" className="pd-f font-mono text-xs text-gold tracking-widest">← {t('PROJETS', 'PROJECTS')}</Link>
        <h1 className="mt-6 font-display font-bold tracking-[-0.05em] leading-[0.88] text-[clamp(44px,15vw,240px)] max-w-[1400px]">
          {p.name.split(' ').map((w, k) => <span key={k} className="w-mask"><span className="pd-w w-in">{w}&nbsp;</span></span>)}
        </h1>
        <p className="pd-f mt-8 max-w-2xl text-xl sm:text-2xl text-ink/90 leading-snug">{p.tagline || p.description}</p>
        <div className="pd-f mt-6"><StatusBadge status={p.status} t={t} /></div>
        <div className="pd-f mt-4 flex flex-wrap gap-2">{p.tags.map((tg) => <span key={tg} className="px-3 py-1.5 rounded-full border border-line text-xs font-mono bg-bg/40">{tg}</span>)}</div>
        {p.url && <Magnetic className="pd-f mt-8"><a href={p.url} target="_blank" rel="noreferrer" className="inline-flex px-7 py-4 rounded-full bg-gold text-ongold font-bold">{t('Visiter le site', 'Visit site')} ↗</a></Magnetic>}
      </div>

      {p.img && <div className="px-5 sm:px-10 max-w-[1200px] mx-auto mt-8"><img src={p.img} alt={p.name} className="pd-r w-full sm:w-auto sm:max-w-[560px] max-h-[260px] sm:max-h-[300px] rounded-2xl border border-line object-cover" /></div>}
      <div className="px-5 sm:px-10 max-w-[1200px] mx-auto">
        {p.fullDescription && <p className="pd-r text-base sm:text-2xl leading-relaxed text-ink/85 py-8 sm:py-16 border-b border-line">{p.fullDescription}</p>}
        {!!p.metrics?.length && <div className="pd-r grid grid-cols-2 md:grid-cols-3 gap-4 py-14 border-b border-line">
          {p.metrics.map((m) => <div key={m.label}><div className="font-display font-bold text-4xl sm:text-5xl text-gold tracking-tight">{m.value}</div><div className="text-sm text-muted mt-2">{m.label}</div></div>)}
        </div>}
        {!!p.keyFeatures?.length && <div className="py-14 border-b border-line">
          <h2 className="pd-r font-display font-bold text-4xl mb-8">{t('Fonctionnalités clés', 'Key features')}</h2>
          {p.keyFeatures.map((f, k) => <div key={k} className="pd-r flex gap-5 py-4 border-t border-line text-lg"><span className="font-mono text-gold text-sm pt-1">{String(k + 1).padStart(2, '0')}</span>{f}</div>)}
        </div>}
        {!!p.architecture?.length && <div className="pd-r py-14">
          <h2 className="font-display font-bold text-4xl mb-6">Architecture</h2>
          <div className="flex flex-wrap gap-3">{p.architecture.map((a) => <span key={a} className="px-4 py-2.5 rounded-2xl border border-line bg-bg2 font-mono text-sm">{a}</span>)}</div>
        </div>}
      </div>

      {next && next.id !== p.id && <Link to={`/projets/${next.id}`} className="block mt-10 px-5 sm:px-10 py-16 border-t border-line group">
        <div className="font-mono text-xs text-gold tracking-widest mb-3">{t('PROJET SUIVANT', 'NEXT PROJECT')}</div>
        <div className="font-display font-bold tracking-tighter text-[clamp(40px,10vw,150px)] leading-none group-hover:translate-x-6 transition-transform duration-500">{next.name} →</div>
      </Link>}
    </div>
  )
}
