import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Gallery({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  const ITEMS = [
    ['/assets/hero.jpg', t('Portrait professionnel', 'Professional portrait'), t("L'attitude et la rigueur d'un développeur prêt pour l'international.", 'The attitude and rigor of a developer ready for the world.')],
    ['/assets/about1.jpg', t('Style décontracté & créatif', 'Relaxed & creative'), t('Session de travail intensive à Bobo-Dioulasso, Burkina Faso.', 'Intensive work session in Bobo-Dioulasso, Burkina Faso.')],
    ['/assets/about2.jpg', t("Regard vers l'avenir", 'Looking ahead'), t('Fierté des racines africaines et vision tournée vers le futur.', 'Pride in African roots and a vision turned to the future.')],
    ['/assets/contact-avatar.jpg', t('Tenue traditionnelle', 'Traditional outfit'), t('Entre héritage burkinabè et exigence professionnelle.', 'Between Burkinabè heritage and professional standards.')],
    ['/assets/footer-avatar.jpg', t('Portrait sobre', 'Clean portrait'), t("Simplicité et élégance, l'essentiel mis en avant.", 'Simplicity and elegance, the essentials up front.')],
    ['/assets/hero-cutout.png', t('Costume', 'Suit'), t('Le sérieux du professionnel.', 'The professional side.')],
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.gl-c').forEach((c, i) => {
        gsap.from(c, { y: 100, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 90%' } })
        gsap.to(c.querySelector('img'), { yPercent: i % 2 ? 8 : -8, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="galerie" className="px-5 sm:px-10 py-12 sm:py-24 max-w-[1400px] mx-auto">
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,8vw,120px)] mb-6 sm:mb-14">{t('Portraits &', 'Portraits &')} <span className="accent-serif">{t('galerie', 'gallery')}</span></h2>
      <div className="columns-2 lg:columns-3 gap-3 sm:gap-5">
        {ITEMS.map(([src, label, desc], i) => (
          compact && i > 3 ? null :
          <button key={src + i} onClick={() => setOpen(i)} data-cursor className="gl-c group relative block w-full mb-3 sm:mb-5 overflow-hidden rounded-[22px] border border-line text-left break-inside-avoid" style={{ aspectRatio: i % 3 === 1 ? '3/4' : i % 3 === 2 ? '1/1' : '4/5', background: '#0a1432' }}>
            <img src={src} alt={label} loading="lazy" className="w-full h-[112%] object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-bg/90 to-transparent opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-500">
              <div className="font-display font-bold text-lg">{label}</div>
            </div>
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="fixed inset-0 z-[150] bg-bg/95 backdrop-blur flex flex-col items-center justify-center p-5" onClick={() => setOpen(null)}>
          <img src={ITEMS[open][0]} alt="" className="max-h-[78vh] max-w-full rounded-2xl object-contain" />
          <div className="mt-5 text-center max-w-md"><div className="font-display font-bold text-2xl">{ITEMS[open][1]}</div><div className="text-muted mt-1">{ITEMS[open][2]}</div></div>
          <div className="mt-4 font-mono text-xs text-gold">{t('Toucher pour fermer', 'Tap to close')}</div>
        </div>
      )}
    </section>
  )
}
