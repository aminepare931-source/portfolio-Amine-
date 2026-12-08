import { useLayoutEffect, useRef, useState } from 'react'
import { useIsMobile } from '../lib/useMedia'
import { Link } from 'react-router-dom'
import { Code2, ShieldCheck, Monitor, Cloud, Sparkles } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import { getCategories } from '../data/skillsData'
import { skillIcon } from '../lib/icons'

const CAT_ICONS = [Code2, ShieldCheck, Monitor, Cloud, Sparkles]

/** Compétences : section épinglée, chaque catégorie apparaît en défilant. */
export default function SkillsPinned() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const cats = getCategories(t)
  const mobile = useIsMobile()
  const [tab, setTab] = useState(0)

  useLayoutEffect(() => {
    if (prefersReduced() || mobile) return
    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>('.sp-panel')
      gsap.set(panels, { autoAlpha: 0 })
      gsap.set(panels[0], { autoAlpha: 1 })
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + cats.length * 90 + '%', pin: true, scrub: 0.7, anticipatePin: 1 }, defaults: { ease: 'none' } })
      panels.forEach((p, i) => {
        const tiles = p.querySelectorAll('.sp-tile')
        tl.fromTo(p, { autoAlpha: i ? 0 : 1 }, { autoAlpha: 1, duration: 0.15 }, i)
        tl.fromTo(p.querySelector('.sp-title'), { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, i)
        tl.fromTo(tiles, { y: 80, opacity: 0, scale: 0.7, rotate: -6 }, { y: 0, opacity: 1, scale: 1, rotate: 0, stagger: 0.04, duration: 0.3, ease: 'back.out(1.6)' }, i + 0.05)
        tl.fromTo(p.querySelectorAll('.sp-ring'), { strokeDashoffset: 113 }, { strokeDashoffset: (_: number, el: Element) => 113 * (1 - +(el as HTMLElement).dataset.pct! / 100), stagger: 0.04, duration: 0.35 }, i + 0.15)
        if (i < panels.length - 1) {
          tl.to(tiles, { y: -60, opacity: 0, scale: 0.85, stagger: 0.02, duration: 0.2 }, i + 0.8)
          tl.to(p, { autoAlpha: 0, duration: 0.1 }, i + 0.92)
        }
      })
      tl.to('.sp-bar', { scaleX: 1, duration: panels.length - 0.3 }, 0)
    }, root)
    return () => ctx.revert()
  }, [cats.length, mobile])

  if (mobile) {
    const c = cats[tab]
    return (
      <section ref={root} id="skills" className="px-5 py-14">
        <div className="flex items-end justify-between gap-3 mb-6">
          <h2 className="font-display font-bold tracking-tighter leading-[0.92] text-[clamp(38px,11vw,60px)]">{t('Compétences', 'Skills')}<br /><span className="accent-serif">{t('maîtrise', 'mastery')}</span></h2>
          <Link to="/competences" className="font-mono text-xs text-gold shrink-0">{t('Tout voir', 'See all')} →</Link>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-5 px-5 [scrollbar-width:none]">
          {cats.map((x, i) => { const Ic = CAT_ICONS[i % CAT_ICONS.length]; return <button key={x.id} onClick={() => setTab(i)} className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border ${i === tab ? 'bg-gold text-ongold border-gold' : 'border-line'}`}><Ic size={14} />{x.label}</button> })}
        </div>
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          {c.skills.map((s) => { const SI = skillIcon(s.n); const col = s.color === '#000000' ? '#eaf1ff' : s.color; return (
            <div key={s.n} className="rounded-2xl border border-line bg-bg2/60 p-3 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-bg flex items-center justify-center shrink-0"><SI size={20} style={{ color: col }} /></span>
              <div className="min-w-0"><div className="font-display font-bold text-[13px] leading-tight">{s.n}</div><div className="font-mono text-[10px] text-muted mt-0.5">{s.pct}% · {s.lvl}</div></div>
            </div>) })}
        </div>
      </section>
    )
  }

  return (
    <section ref={root} id="skills" className="relative min-h-[100svh] overflow-hidden flex flex-col justify-center px-5 sm:px-10 py-20">
      <div className="max-w-[1400px] mx-auto w-full">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-10">
          <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,7vw,100px)]">{t('Compétences &', 'Skills &')}<br /><span className="accent-serif">{t('maîtrise', 'mastery')}</span></h2>
          <Link to="/competences" className="font-mono text-sm text-gold">{t('Voir la page complète', 'See full page')} →</Link>
        </div>
        <div className="relative min-h-[58vh] sm:min-h-[52vh]">
          {cats.map((c, i) => {
            const Ic = CAT_ICONS[i % CAT_ICONS.length]
            return (
              <div key={c.id} className="sp-panel absolute inset-0">
                <div className="sp-title flex items-center gap-3 mb-5 sm:mb-8">
                  <span className="w-11 h-11 rounded-2xl bg-gold text-ongold flex items-center justify-center"><Ic size={22} /></span>
                  <span className="font-display font-bold text-xl sm:text-3xl">{c.label}</span>
                  <span className="font-mono text-xs text-muted ml-auto">{String(i + 1).padStart(2, '0')} / {String(cats.length).padStart(2, '0')}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4">
                  {c.skills.map((s) => {
                    const SI = skillIcon(s.n)
                    const col = s.color === '#000000' ? '#eaf1ff' : s.color
                    return (
                      <div key={s.n} className="sp-tile rounded-2xl sm:rounded-3xl border border-line bg-bg2/60 p-3.5 sm:p-5 flex items-center gap-3 sm:gap-4">
                        <div className="relative shrink-0 w-12 h-12 sm:w-16 sm:h-16">
                          <svg viewBox="0 0 44 44" className="absolute inset-0 -rotate-90"><circle cx="22" cy="22" r="18" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="3" /><circle className="sp-ring" data-pct={s.pct} cx="22" cy="22" r="18" fill="none" stroke={col} strokeWidth="3" strokeLinecap="round" strokeDasharray="113" strokeDashoffset="113" /></svg>
                          <SI className="absolute inset-0 m-auto" size={22} style={{ color: col }} />
                        </div>
                        <div className="min-w-0"><div className="font-display font-bold text-sm sm:text-base leading-tight">{s.n}</div><div className="font-mono text-[11px] text-muted mt-0.5">{s.pct}% · {s.lvl}</div></div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
        <div className="mt-6 h-[3px] bg-line"><div className="sp-bar h-full bg-gold origin-left" style={{ transform: 'scaleX(0)' }} /></div>
      </div>
    </section>
  )
}
