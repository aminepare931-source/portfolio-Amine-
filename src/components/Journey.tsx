import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Journey() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const M = [
    [t('Avant 2023', 'Before 2023'), t('Digital & Création', 'Digital & Creation'), t('Graphisme, e-commerce, contenu digital', 'Graphic design, e-commerce, content')],
    ['2023 — 2024', t('Informatique & Systèmes', 'Computing & Systems'), t('Maintenance Windows, Linux, Ubuntu', 'Windows, Linux, Ubuntu maintenance')],
    ['2024', t('Entrée dans le Développement', 'Entering Development'), t('Fondamentaux du web', 'Web fundamentals')],
    ['2024 — 2025', t('Spécialisation Frontend', 'Frontend'), 'React, Vite, Tailwind, TypeScript'],
    ['2025', 'Backend & Fullstack', t('API, bases de données, architecture', 'APIs, databases, architecture')],
    ['2025', 'Web & Mobile', t('Produits multiplateformes', 'Cross-platform products')],
    ['2025 — 2026', 'Git & GitHub', t('Gestion de projet & collaboration', 'Project management & collaboration')],
    ['2026', t('Sécurité', 'Security'), t('Sécurisation des applications', 'Application security')],
    ['2026', t('Intelligence Artificielle', 'Artificial Intelligence'), t('IA intégrée aux applications', 'AI inside applications')],
    [t('2026 — Présent', '2026 — Now'), 'Automatisation', t('Systèmes connectés & processus automatisés', 'Connected systems & automation')],
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.to('.jn-fill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.jn-list', start: 'top 60%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.jn-item').forEach((el, i) => {
        gsap.from(el, { x: i % 2 ? 60 : -60, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } })
        gsap.from(el.querySelector('.jn-dot'), { scale: 0, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: el, start: 'top 70%' } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="journey" className="px-5 sm:px-10 py-24 max-w-[1200px] mx-auto">
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)] mb-16">{t('Mon', 'My')} <span className="accent-serif">{t('parcours', 'journey')}</span></h2>
      <div className="jn-list relative pl-8 sm:pl-0">
        <div className="absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-px bg-line" />
        <div className="jn-fill absolute left-[11px] sm:left-1/2 top-0 bottom-0 w-[3px] -ml-[1px] bg-gradient-to-b from-blue to-gold origin-top" style={{ transform: 'scaleY(0)' }} />
        {M.map(([d, r, c], i) => (
          <div key={i} className={`jn-item relative sm:w-1/2 py-6 sm:py-10 ${i % 2 ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-right'}`}>
            <span className={`jn-dot absolute top-9 sm:top-[3.1rem] -left-[26px] sm:left-auto w-[11px] h-[11px] rounded-full bg-gold ring-4 ring-bg ${i % 2 ? 'sm:-left-[6px]' : 'sm:-right-[6px]'}`} />
            <div className="font-mono text-xs tracking-widest text-gold mb-2">{d}</div>
            <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-tight leading-tight">{r}</h3>
            <p className="mt-2 text-muted text-sm sm:text-base">{c}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
