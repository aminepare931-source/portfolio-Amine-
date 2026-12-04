import { useLayoutEffect, useRef } from 'react'
import { Code, Zap, Award, ShieldCheck } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
const SI = [Code, Zap, Award, ShieldCheck]
import { useLanguage } from '../context/LanguageContext'

export default function Stats() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const items = [
    { n: 3, s: '+', l: t("Années d'expérience", 'Years of experience') },
    { n: 12, s: '+', l: t('Projets déployés', 'Projects shipped') },
    { n: 42, s: '+', l: t('Technologies maîtrisées', 'Technologies mastered') },
    { n: 100, s: '%', l: t('Rigueur & fiabilité', 'Rigor & reliability') },
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      root.current!.querySelectorAll<HTMLElement>('[data-n]').forEach((el) => {
        const o = { v: 0 }, target = +el.dataset.n!
        gsap.to(o, { v: target, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => (el.textContent = String(Math.round(o.v))) })
      })
      gsap.from('.st-i', { y: 60, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} className="px-5 sm:px-10 py-8 sm:py-20 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line">
        {items.map((it, i) => (
          <div key={i} className="st-i py-5 sm:py-10 pr-4 border-b border-line lg:border-b-0 lg:border-r last:border-r-0">
            {(() => { const Ic = SI[i]; return <Ic size={26} className="text-gold mb-4" /> })()}
            <div className="font-display font-bold tracking-tighter leading-none text-[clamp(48px,11vw,160px)]"><span data-n={it.n}>0</span><span className="text-gold">{it.s}</span></div>
            <div className="mt-3 text-sm text-muted">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
