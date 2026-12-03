import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchSettings, DEFAULT_SETTINGS, SiteSettings } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

export default function ContactBig() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const [s, setS] = useState<SiteSettings>(DEFAULT_SETTINGS)
  useEffect(() => { fetchSettings().then(setS) }, [])
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.ct-w', { yPercent: 115, stagger: 0.12, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 65%' } })
      gsap.from('.ct-av', { y: 140, opacity: 0, duration: 1, ease: 'back.out(1.3)', scrollTrigger: { trigger: root.current, start: 'top 55%' } })
      gsap.from('.ct-b', { y: 30, opacity: 0, stagger: 0.1, duration: 0.7, scrollTrigger: { trigger: root.current, start: 'top 45%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="contact" className="relative overflow-hidden px-5 sm:px-10 pt-28 pb-16 mt-10" style={{ background: 'linear-gradient(180deg, #050b1f, #0446b0 60%, #0068e8)' }}>
      <div className="max-w-[1400px] mx-auto relative">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-6">— {t('Une idée, un projet ?', 'An idea, a project?')}</div>
        <h2 className="font-display font-bold tracking-[-0.05em] leading-[0.85] text-[clamp(70px,20vw,300px)]">
          <span className="w-mask block"><span className="ct-w w-in">{t('PARLONS', 'LET’S')}</span></span>
          <span className="w-mask block"><span className="ct-w w-in outline-text">{t('ENSEMBLE', 'TALK')}<span className="text-gold" style={{ WebkitTextStroke: 0 }}>.</span></span></span>
        </h2>
        <img src="/assets/avatar/thumbs.webp" alt="" className="ct-av absolute right-[-6%] sm:right-0 bottom-[-6%] w-[48vw] sm:w-[26vw] max-w-[380px] pointer-events-none" />
        <div className="mt-12 flex flex-wrap gap-3 relative z-10">
          <Magnetic className="ct-b"><a href={`https://wa.me/${s.whatsapp}?text=Bonjour%20Amine%2C%20je%20souhaite%20discuter%20d%27un%20projet`} target="_blank" rel="noreferrer" className="inline-flex px-8 py-5 rounded-full bg-gold text-bg font-bold">WhatsApp ↗</a></Magnetic>
          <Magnetic className="ct-b"><a href={`mailto:${s.email}`} className="inline-flex px-8 py-5 rounded-full bg-ink text-bg font-bold">{t('Écrire un e-mail', 'Send an email')}</a></Magnetic>
          <Magnetic className="ct-b"><Link to="/contact" className="inline-flex px-8 py-5 rounded-full border border-white/40 font-semibold backdrop-blur">{t('Formulaire', 'Contact form')}</Link></Magnetic>
        </div>
        <div className="ct-b mt-10 font-mono text-sm text-white/70">{s.email} · {s.phone}</div>
      </div>
    </section>
  )
}
