import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Manifesto() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const text = t(
    'Moi c’est Amine. Je suis développeur et je dirige AMINE DIGITAL, ma propre entreprise de digitalisation. Je construis des sites, des applis et beaucoup d’IA, avec des solutions adaptées à l’Afrique.',
    'I’m Amine. I’m a developer and I run AMINE DIGITAL, my own digitalisation company. I build websites, apps and a lot of AI, with solutions adapted to Africa.'
  )
  const words = text.split(' ')
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.mf-w', { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } })
    }, root)
    return () => ctx.revert()
  }, [text])
  return (
    <section ref={root} id="about" className="relative px-5 sm:px-10 py-12 sm:py-40 max-w-[1400px] mx-auto">
      <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-8">— {t('À propos', 'About')}</div>
      <p className="font-display font-semibold text-[clamp(24px,5.6vw,82px)] leading-[1.08] tracking-tight">
        {words.map((w, i) => <span key={i} className="mf-w inline-block mr-[0.28em]">{w}</span>)}
      </p>
    </section>
  )
}
