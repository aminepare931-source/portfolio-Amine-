import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useIsMobile } from '../lib/useMedia'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchProjects, localizeProject, Project } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'
import { StatusBadge } from '../lib/status'

export default function ProjectStack() {
  const { t, lang } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const [list, setList] = useState<Project[]>([])
  const mobile = useIsMobile()
  useEffect(() => { fetchProjects().then((p) => setList(p.slice(0, mobile ? 3 : 4))) }, [])

  useLayoutEffect(() => {
    if (prefersReduced() || !list.length) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.pj-card')
      cards.forEach((c, i) => {
        if (i < cards.length - 1) {
          gsap.to(c, { scale: mobile ? 0.94 : 0.92, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top 90%', end: mobile ? 'top 12%' : 'top 14%', scrub: true } })
        }
        gsap.from(c.querySelectorAll('.pj-in'), { y: 50, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 70%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [list, mobile])

  return (
    <section ref={root} id="projets" className="relative px-4 sm:px-10 pt-14 sm:pt-24 pb-12 sm:pb-20 max-w-[1500px] mx-auto">
      <div className="flex items-end justify-between mb-6 sm:mb-16 px-1">
        <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,8vw,120px)]">{t('Projets', 'Selected')}<br /><span className="accent-serif">{t('choisis', 'work')}</span></h2>
        <Link to="/projets" className="hidden sm:inline text-sm font-mono text-gold">{t('Tous les projets', 'All projects')} →</Link>
      </div>
      {list.map((p0, i) => localizeProject(p0, lang)).map((p, i) => (
        <Link key={p.id} to={`/projets/${p.id}`} className={`keep-dark pj-card sticky block mb-4 sm:mb-10 origin-top rounded-[28px] sm:rounded-[32px] border border-line overflow-hidden`}
          style={{ top: mobile ? `calc(9vh + ${i * 9}px)` : `calc(11vh + ${i * 14}px)`, background: `linear-gradient(150deg, ${p.color || '#1a82ff'}33, #0a1432 60%)` }}>
          <div className="relative grid md:grid-cols-[1.1fr_1fr] gap-3 sm:gap-6 p-4 sm:p-10 md:min-h-[56vh]">
            <div className="flex flex-col justify-between">
              <div className="pj-in relative overflow-hidden rounded-2xl mb-3 sm:mb-4 h-24 sm:h-28 max-w-full sm:max-w-[260px] border border-line flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${p.color || '#1a82ff'}, #0a1432)` }}>
                {p.img ? <img src={p.img} alt={p.name} className="absolute inset-0 w-full h-full object-cover" draggable={false} /> : <span className="text-5xl sm:text-6xl">{p.emoji || '🚀'}</span>}
              </div>
              <div className="pj-in flex items-center gap-3 font-mono text-xs tracking-widest text-muted">{String(i + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}<StatusBadge status={p.status} t={t} className="tracking-normal" /></div>
              <h3 className="pj-in font-display font-bold tracking-tighter leading-[0.9] text-[clamp(32px,7.5vw,112px)] my-2 sm:my-5">{p.name}</h3>
              <div className="pj-in flex flex-wrap gap-2">{p.tags.slice(0, 5).map((tg) => <span key={tg} className="px-3 py-1.5 rounded-full border border-line text-xs font-mono bg-bg/40">{tg}</span>)}</div>
            </div>
            <div className="flex flex-col justify-between gap-6">
              <p className="pj-in text-base sm:text-xl leading-snug text-ink/90 line-clamp-3 sm:line-clamp-none">{p.tagline || p.description}</p>
              <div className="pj-in hidden sm:grid grid-cols-2 gap-3">
                {(p.metrics || []).slice(0, 4).map((m) => (
                  <div key={m.label} className="rounded-2xl border border-line bg-bg/40 p-4">
                    <div className="font-display font-bold text-xl sm:text-2xl text-gold leading-tight">{m.value}</div>
                    <div className="text-[11px] text-muted mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
              <Magnetic className="pj-in self-start"><span className="inline-flex px-6 py-3.5 rounded-full bg-ink text-bg font-bold text-sm">{t('Voir le projet', 'View project')} ↗</span></Magnetic>
            </div>
          </div>
        </Link>
      ))}
      <div className="sm:hidden text-center"><Link to="/projets" className="text-sm font-mono text-gold">{t('Tous les projets', 'All projects')} →</Link></div>
    </section>
  )
}
