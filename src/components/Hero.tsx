import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'
import { SiReact, SiTypescript, SiNodedotjs, SiSupabase, SiPython, SiWhatsapp, SiTailwindcss, SiGooglegemini } from 'react-icons/si'
const ORB = [[SiReact, '#61DAFB'], [SiTypescript, '#3178C6'], [SiNodedotjs, '#5FA04E'], [SiSupabase, '#3ECF8E'], [SiPython, '#3776AB'], [SiWhatsapp, '#25D366'], [SiTailwindcss, '#38BDF8'], [SiGooglegemini, '#8E75FF']] as const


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
      const mob = window.matchMedia('(max-width: 767px)').matches
      const sc = gsap.timeline({ scrollTrigger: mob ? { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 } : { trigger: root.current, start: 'top top', end: '+=75%', pin: true, scrub: 0.6, anticipatePin: 1 }, defaults: { ease: 'none' } })
      sc.to('.h-title', { yPercent: -30, scale: 0.86, opacity: 0.15, transformOrigin: '0 50%' }, 0)
        .to('.h-av', { yPercent: 6, scale: 1.18, rotate: 3 }, 0)
        .to('.h-glow', { scale: 1.8, opacity: 0.1 }, 0)
        .to('.orbit', { rotate: 120 }, 0)
        .to('.orb-i', { rotate: -120 }, 0)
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
    <section ref={root} id="top" className="relative min-h-[92svh] sm:min-h-[100svh] overflow-hidden flex flex-col justify-end pb-6 sm:pb-12">
      <div className="absolute inset-0 grid-bg" />
      <div className="h-glow absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[85vmin] h-[85vmin] rounded-full" style={{ background: 'radial-gradient(circle, rgba(26,130,255,.55), rgba(0,104,232,.15) 55%, transparent 70%)' }} />

      <div className="h-av absolute right-[-6%] sm:right-[4%] -bottom-[6vw] sm:bottom-0 w-[56vw] sm:w-[38vw] max-w-[640px] z-10">
        <div className="h-av-in relative">
          <div className="orbit absolute left-[-25%] top-[-14%] w-[150%] aspect-square pointer-events-none"><div className="orbit-spin absolute inset-0">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full"><circle cx="50" cy="50" r="49" fill="none" stroke="rgba(234,241,255,.14)" strokeDasharray="1 2.2" strokeWidth=".25" /><circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,201,51,.22)" strokeWidth=".2" /></svg>
            {ORB.map(([Ic, col], i) => { const a = (i / ORB.length) * Math.PI * 2; return (
              <div key={i} className="orb-i absolute w-[9%] aspect-square" style={{ left: `${50 + 49 * Math.cos(a) - 4.5}%`, top: `${50 + 49 * Math.sin(a) - 4.5}%` }}>
                <div className="orb-in w-full h-full rounded-2xl bg-bg/80 backdrop-blur border border-line flex items-center justify-center">
                  <Ic className="w-[55%] h-[55%]" style={{ color: col }} />
                </div>
              </div>) })}
          </div></div><img src="/assets/hero-cutout.png" alt="Mouhamed Amine Paré" className="w-full select-none" draggable={false} style={{ maskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, #000 82%, transparent 100%)' }} />
          <img src="/assets/avatar/wave.webp" alt="Amine, avatar 2D" className="floaty absolute -left-[16%] sm:-left-[22%] bottom-[6%] w-[34%] drop-shadow-[0_12px_30px_rgba(0,0,0,.5)]" draggable={false} />
        </div>
      </div>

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
          {t('Je fais des sites, des applis et des bots pour les gens et les entreprises d’ici. Et ça se paye en Mobile Money.', 'I build websites, apps and bots for people and businesses around me. And you can pay with Mobile Money.')}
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
