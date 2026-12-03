import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

const CHIPS = [
  { l: 'React', c: 'top-[18%] left-[4%]', d: 0 },
  { l: 'Supabase', c: 'top-[34%] right-[3%]', d: 1.2 },
  { l: 'IA · Gemini', c: 'bottom-[30%] left-[6%]', d: 0.6 },
  { l: 'Mobile Money', c: 'top-[12%] right-[22%]', d: 1.8 },
]

export default function Hero({ ready }: { ready: boolean }) {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true, delay: 0.1 })
      tl.from('.h-w', { yPercent: 115, stagger: 0.1, duration: 1.1, ease: 'power4.out' })
        .from('.h-av', { y: 120, opacity: 0, scale: 0.85, duration: 1.1, ease: 'back.out(1.4)' }, 0.2)
        .from('.h-chip', { scale: 0, opacity: 0, stagger: 0.12, duration: 0.6, ease: 'back.out(2)' }, 0.8)
        .from('.h-fade', { y: 24, opacity: 0, stagger: 0.1, duration: 0.7 }, 0.7)
      ;(root.current as any).__tl = tl
      gsap.to('.h-title', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-av', { yPercent: 12, rotate: 4, scale: 1.08, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-glow', { scale: 1.6, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      const mv = (e: MouseEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5), y = (e.clientY / window.innerHeight - 0.5)
        gsap.to('.h-av-in', { x: x * 24, y: y * 16, duration: 0.8 })
        gsap.to('.h-chip-in', { x: x * -36, y: y * -24, duration: 1 })
      }
      window.addEventListener('mousemove', mv)
      return () => window.removeEventListener('mousemove', mv)
    }, root)
    return () => ctx.revert()
  }, [])

  useLayoutEffect(() => { if (ready) (root.current as any)?.__tl?.play() }, [ready])

  return (
    <section ref={root} id="top" className="relative min-h-[100svh] overflow-hidden flex flex-col justify-end pb-8 sm:pb-12">
      <div className="absolute inset-0 grid-bg" />
      <div className="h-glow absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[85vmin] h-[85vmin] rounded-full" style={{ background: 'radial-gradient(circle, rgba(26,130,255,.55), rgba(0,104,232,.15) 55%, transparent 70%)' }} />

      <div className="h-av absolute right-[-6%] sm:right-[4%] -bottom-[6vw] sm:bottom-0 w-[56vw] sm:w-[38vw] max-w-[640px] z-10">
        <div className="h-av-in relative"><img src="/assets/hero-cutout.png" alt="Mouhamed Amine Paré" className="w-full select-none" draggable={false} style={{ maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)' }} />
          <img src="/assets/avatar/wave.webp" alt="Amine, avatar 2D" className="floaty absolute -left-[16%] sm:-left-[22%] bottom-[6%] w-[34%] drop-shadow-[0_12px_30px_rgba(0,0,0,.5)]" draggable={false} />
        </div>
      </div>
      {CHIPS.map((c) => (
        <div key={c.l} className={`h-chip absolute ${c.c} z-20 hidden sm:block`}>
          <div className="h-chip-in"><div className="floaty font-mono text-xs px-3.5 py-2 rounded-full border border-line bg-bg/70 backdrop-blur text-ink" style={{ animationDelay: `${c.d}s` }}>{c.l}</div></div>
        </div>
      ))}

      <div className="h-title relative z-20 px-5 sm:px-10 pt-28 pb-[44vw] sm:pb-0">
        <div className="h-fade font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase text-gold mb-4 flex items-center gap-3">
          <span className="relative flex w-2 h-2"><i className="pulse-ring absolute inset-0 rounded-full bg-gold" /><i className="relative w-2 h-2 rounded-full bg-gold" /></span>
          {t('Développeur Full-Stack · Bobo-Dioulasso, Burkina Faso', 'Full-Stack Developer · Bobo-Dioulasso, Burkina Faso')}
        </div>
        <h1 className="font-display font-bold leading-[0.82] tracking-[-0.05em] text-[clamp(78px,24vw,360px)]" aria-label="Amine Paré">
          <span className="w-mask block"><span className="h-w w-in">AMINE</span></span>
          <span className="w-mask block"><span className="h-w w-in outline-text">PARÉ<span className="text-gold" style={{ WebkitTextStroke: 0 }}>.</span></span></span>
        </h1>
        <div className="h-fade mt-6 max-w-md text-base sm:text-lg text-muted leading-relaxed">
          {t('Sites web, applications, IA et automatisation — pensés pour l’Afrique, payés en Mobile Money.', 'Websites, apps, AI and automation — built for Africa, paid with Mobile Money.')}
        </div>
        <div className="h-fade mt-7 flex flex-wrap gap-3 items-center">
          <Magnetic><Link to="/projets" className="inline-flex px-7 py-4 rounded-full bg-gold text-bg font-bold text-sm">{t('Voir mes projets', 'See my work')} →</Link></Magnetic>
          <Magnetic><Link to="/contact" className="inline-flex px-7 py-4 rounded-full border border-line text-ink font-semibold text-sm backdrop-blur hover:border-gold transition-colors">{t('Me contacter', 'Contact me')}</Link></Magnetic>
        </div>
      </div>

      <div className="h-fade absolute bottom-6 right-5 sm:right-10 z-20 hidden sm:flex items-center gap-3 font-mono text-[11px] tracking-widest text-muted">
        SCROLL <span className="block w-px h-12 bg-line overflow-hidden"><i className="block w-full h-1/2 bg-gold animate-[floaty_1.6s_ease-in-out_infinite]" /></span>
      </div>
    </section>
  )
}
