import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function SkillsRows() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const ROWS: [string, string[]][] = [
    [t('Langages', 'Languages'), ['TypeScript', 'Python', 'C / C++', 'PHP', 'Go', 'Bash', 'SQL']],
    ['Frontend', ['React', 'Vite', 'Tailwind', 'GSAP', 'Framer Motion', 'Three.js']],
    ['Backend & Cloud', ['Node.js', 'Supabase', 'PostgreSQL', 'Cloudflare', 'Vercel', 'Firebase']],
    [t('IA & Automatisation', 'AI & Automation'), ['Gemini', 'WhatsApp API', 'Webhooks', 'Bots Python']],
    [t('Cybersécurité', 'Security'), ['OWASP', 'JWT / OAuth2', 'Hardening', 'WAF']],
    ['Mobile Money', ['CinetPay', 'Orange Money', 'Moov Money']],
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.sk-row').forEach((r) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: r, start: 'top 85%' } })
        tl.from(r.querySelector('.sk-line'), { scaleX: 0, duration: 1, ease: 'power3.inOut' })
          .from(r.querySelector('.sk-t'), { yPercent: 110, duration: 0.8, ease: 'power4.out' }, 0.1)
          .from(r.querySelectorAll('.sk-p'), { y: 24, opacity: 0, stagger: 0.05, duration: 0.5 }, 0.3)
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="skills" className="px-5 sm:px-10 py-24 max-w-[1400px] mx-auto">
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)] mb-14">{t('Ma', 'My')} <span className="accent-serif">{t('boîte à outils', 'toolbox')}</span></h2>
      {ROWS.map(([name, pills]) => (
        <div key={name} className="sk-row group relative py-7 sm:py-9 grid md:grid-cols-[minmax(240px,1fr)_2fr] gap-4 md:gap-10 items-center">
          <div className="sk-line absolute top-0 left-0 right-0 h-px bg-line origin-left" />
          <div className="w-mask"><div className="sk-t w-in"><h3 className="font-display font-bold text-3xl sm:text-5xl tracking-tight group-hover:text-gold group-hover:translate-x-2 transition-all duration-300">{name}</h3></div></div>
          <div className="flex flex-wrap gap-2.5">{pills.map((p) => <span key={p} className="sk-p px-4 py-2 rounded-full border border-line text-sm font-mono hover:bg-gold hover:text-bg hover:border-gold transition-colors">{p}</span>)}</div>
        </div>
      ))}
      <div className="h-px bg-line" />
    </section>
  )
}
