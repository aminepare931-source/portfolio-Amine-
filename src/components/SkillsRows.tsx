import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import { getCategories } from '../data/skillsData'
import { skillIcon } from '../lib/icons'
import { Code2, ShieldCheck, Monitor, Cloud, Sparkles } from 'lucide-react'
const CI = [Code2, ShieldCheck, Monitor, Cloud, Sparkles]

export default function SkillsRows() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const cats = getCategories(t)
  const [tab, setTab] = useState(0)
  const cat = cats[tab]

  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.sk-card', { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.07, duration: 0.6, ease: 'power3.out' })
      gsap.fromTo('.sk-bar', { scaleX: 0 }, { scaleX: 1, stagger: 0.07, duration: 1.1, ease: 'power3.out', delay: 0.15 })
    }, root)
    return () => ctx.revert()
  }, [tab])
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.sk-h', { yPercent: 110, stagger: 0.1, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="skills" className="px-5 sm:px-10 py-12 sm:py-24 max-w-[1400px] mx-auto">
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)] mb-10">
        <span className="w-mask"><span className="sk-h w-in">{t('Compétences &', 'Skills &')}&nbsp;</span></span><br /><span className="w-mask"><span className="sk-h w-in accent-serif">{t('maîtrise', 'mastery')}</span></span>
      </h2>
      <div className="flex flex-wrap gap-2 mb-10">
        {cats.map((c, i) => { const CIc = CI[i % CI.length]; return (
          <button key={c.id} onClick={() => setTab(i)} className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border transition-colors ${i === tab ? 'bg-gold text-ongold border-gold' : 'border-line hover:border-gold'}`}><CIc size={16} />{c.label}</button>
        ) })}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {cat.skills.map((s) => (
          <div key={s.n} className="sk-card rounded-3xl border border-line bg-bg2/50 p-6 hover:border-gold/60 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">{(() => { const SI = skillIcon(s.n); return <span className="w-11 h-11 rounded-2xl bg-bg flex items-center justify-center border border-line shrink-0"><SI size={22} style={{ color: s.color === '#000000' ? '#eaf1ff' : s.color }} /></span> })()}<h3 className="font-display font-bold text-xl sm:text-2xl leading-tight">{s.n}</h3></div>
              <span className="font-mono text-xs px-2.5 py-1 rounded-full border border-line text-gold whitespace-nowrap">{s.lvl}</span>
            </div>
            <p className="text-sm text-muted mt-2 leading-relaxed">{s.d}</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-line overflow-hidden"><div className="sk-bar h-full rounded-full origin-left" style={{ width: `${s.pct}%`, background: `linear-gradient(90deg, #1a82ff, ${s.color === '#000000' ? '#ffc933' : s.color})` }} /></div>
              <span className="font-mono text-xs w-10 text-right">{s.pct}%</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">{s.tags.map((tg: string) => <span key={tg} className="px-3 py-1 rounded-full border border-line text-[11px] font-mono">{tg}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
