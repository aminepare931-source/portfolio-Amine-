import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Manifesto() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const text = t(
    'Moi c’est Amine. Je fais des sites, des applis et des bots WhatsApp pour les gens d’ici. J’ai tout appris tout seul, en construisant de vrais projets, et je fais en sorte que ça marche bien même quand la connexion est lente.',
    'I’m Amine. I build websites, apps and WhatsApp bots for the people around me. I taught myself everything by building real projects, and I make sure it all works well even on a slow connection.'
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
