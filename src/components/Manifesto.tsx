import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Manifesto() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const text = t(
    'Autodidacte à Bobo-Dioulasso, je transforme des idées en produits web, mobiles et IA : rapides même sur connexion modérée, sécurisés, et pensés pour le paiement Mobile Money.',
    'Self-taught in Bobo-Dioulasso, I turn ideas into web, mobile and AI products: fast even on modest connections, secure, and built for Mobile Money payments.'
  )
  const words = text.split(' ')
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.mf-w', { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } })
      gsap.from('.mf-av', { yPercent: 30, rotate: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [text])
  return (
    <section ref={root} id="about" className="relative px-5 sm:px-10 py-32 sm:py-48 max-w-[1400px] mx-auto">
      <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-8">— {t('À propos', 'About')}</div>
      <p className="font-display font-semibold text-[clamp(30px,5.6vw,82px)] leading-[1.08] tracking-tight">
        {words.map((w, i) => <span key={i} className="mf-w inline-block mr-[0.28em]">{w}</span>)}
      </p>
      <img src="/assets/avatar/idea.webp" alt="" className="mf-av hidden md:block absolute right-6 -bottom-10 w-56 lg:w-72 opacity-95" />
    </section>
  )
}
