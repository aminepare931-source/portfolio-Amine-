import { useLayoutEffect, useRef, useState } from 'react'
import { Palette, Monitor, Rocket, Target, Settings, Smartphone, GitBranch, ShieldCheck, Bot, Zap } from 'lucide-react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion'
import { FloatSymbols } from './SvgBits'
const JI0 = [Palette, Monitor, Rocket, Target, Settings, Smartphone, GitBranch, ShieldCheck, Bot, Zap]
const JIfor = (i: number, n: number) => JI0[(JI0.length - n + i) % JI0.length]
import { useLanguage } from '../context/LanguageContext'
import { getMilestones } from '../data/journeyData'

export default function Journey({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const all = getMilestones(t)
  const mobileCut = compact && typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
  const M = mobileCut ? all.slice(-5) : all
  const [cur, setCur] = useState(0)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.jn-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.jn-list', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.jn-item').forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && setCur(i) })
        gsap.from(el, { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } })
        gsap.from(el.querySelector('.jn-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 70%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="journey" className="relative px-5 sm:px-10 py-12 sm:py-24 max-w-[1200px] mx-auto">
      <FloatSymbols items={[{ s: 'cursor', x: '88%', y: '12%', size: 60 }, { s: 'hash', x: '3%', y: '45%', size: 56, speed: 1.4, color: '#1a82ff' }, { s: 'wifi', x: '90%', y: '72%', size: 64, speed: 0.8 }]} />
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,8vw,120px)] mb-6 sm:mb-16">{t('Mon', 'My')} <span className="accent-serif">{t('parcours', 'journey')}</span></h2>
      <div className="sticky top-16 z-30 -mx-2 mb-4 px-4 py-3 rounded-2xl bg-bg/85 backdrop-blur border border-line flex items-center gap-4">
        {(() => { const Ic = JIfor(cur, M.length); return <span className="w-12 h-12 rounded-2xl bg-gold text-ongold flex items-center justify-center shrink-0"><Ic size={24} /></span> })()}
        <div className="min-w-0"><div className="font-display font-bold text-2xl sm:text-4xl tracking-tight leading-none">{M[cur].date}</div><div className="text-xs text-muted truncate mt-1">{M[cur].role}</div></div>
        <div className="ml-auto font-mono text-xs text-gold">{String(cur + 1).padStart(2, '0')} / {String(M.length).padStart(2, '0')}</div>
      </div>
      <div className="jn-list relative pl-8 sm:pl-0">
        <div className="absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-px bg-line" />
        <div className="jn-fill absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-[3px] -ml-[1px] bg-gradient-to-b from-blue to-gold origin-top" style={{ transform: 'scaleY(0)' }} />
        {M.map((m, i) => (
          <div key={i} className={`jn-item relative sm:w-1/2 py-3 sm:py-10 ${i % 2 ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-right'}`}>
            {(() => { const Ic = JIfor(i, M.length); return <span className={`jn-dot absolute top-7 sm:top-10 -left-[40px] sm:left-auto w-8 h-8 rounded-full bg-gold text-ongold ring-4 ring-bg flex items-center justify-center ${i % 2 ? 'sm:-left-[16px]' : 'sm:-right-[16px]'}`}><Ic size={15} /></span> })()}
            <div className="font-mono text-xs tracking-widest text-gold mb-2">{m.date}</div>
            <h3 className="font-display font-bold text-xl sm:text-4xl tracking-tight leading-tight">{m.role}</h3>
            <p className="mt-1 text-ink/80 text-sm sm:text-base font-semibold">{m.co}</p>
            <p className="mt-2 sm:mt-3 text-muted text-sm sm:text-base leading-relaxed line-clamp-2 sm:line-clamp-none">{m.d}</p>
            <div className={`mt-4 hidden sm:flex flex-wrap gap-2 ${i % 2 ? '' : 'sm:justify-end'}`}>{m.skills.map((k: string) => <span key={k} className="px-3 py-1 rounded-full border border-line text-[11px] font-mono">{k}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
