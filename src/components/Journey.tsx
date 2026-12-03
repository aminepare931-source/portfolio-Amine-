import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import { getMilestones } from '../data/journeyData'

export default function Journey() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const M = getMilestones(t)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.jn-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.jn-list', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.jn-item').forEach((el, i) => {
        gsap.from(el, { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } })
        gsap.from(el.querySelector('.jn-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 70%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="journey" className="px-5 sm:px-10 py-24 max-w-[1200px] mx-auto">
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)] mb-16">{t('Mon', 'My')} <span className="accent-serif">{t('parcours', 'journey')}</span></h2>
      <div className="jn-list relative pl-8 sm:pl-0">
        <div className="absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-px bg-line" />
        <div className="jn-fill absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-[3px] -ml-[1px] bg-gradient-to-b from-blue to-gold origin-top" style={{ transform: 'scaleY(0)' }} />
        {M.map((m, i) => (
          <div key={i} className={`jn-item relative sm:w-1/2 py-6 sm:py-10 ${i % 2 ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-right'}`}>
            <span className={`jn-dot absolute top-9 sm:top-[3.1rem] -left-[26px] sm:left-auto w-[11px] h-[11px] rounded-full bg-gold ring-4 ring-bg ${i % 2 ? 'sm:-left-[6px]' : 'sm:-right-[6px]'}`} />
            <div className="font-mono text-xs tracking-widest text-gold mb-2">{m.date}</div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-tight leading-tight">{m.role}</h3>
            <p className="mt-1 text-ink/80 text-sm sm:text-base font-semibold">{m.co}</p>
            <p className="mt-3 text-muted text-sm sm:text-base leading-relaxed">{m.d}</p>
            <div className={`mt-4 flex flex-wrap gap-2 ${i % 2 ? '' : 'sm:justify-end'}`}>{m.skills.map((k: string) => <span key={k} className="px-3 py-1 rounded-full border border-line text-[11px] font-mono">{k}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
