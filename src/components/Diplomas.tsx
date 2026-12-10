import { useLayoutEffect, useRef } from 'react'
import { GraduationCap, Sun, Zap } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

export default function Diplomas() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const items = [
    { Ic: Zap, tag: t("Diplôme d'État", 'State diploma'), name: 'BAC Professionnel', sub: t('Spécialité : Énergie Solaire', 'Specialty: Solar Energy'), d: t("Électrotechnique, systèmes solaires photovoltaïques et circuits électriques.", 'Electrotechnics, photovoltaic solar systems and electrical circuits.') },
    { Ic: Sun, tag: t("Diplôme d'État", 'State diploma'), name: 'BEP', sub: t('Option : Énergie Solaire', 'Option: Solar Energy'), d: t("Bases de l'électricité, schémas de câblage, conversion d'énergie et dépannage.", 'Electrical basics, wiring diagrams, energy conversion and troubleshooting.') },
    { Ic: GraduationCap, tag: t('Premier cycle', 'Junior secondary'), name: 'BEPC', sub: t("Brevet d'Études du Premier Cycle", 'Junior High School Certificate'), d: t('Socle scientifique et littéraire solide.', 'A solid scientific and literary foundation.') },
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.dp-c', { y: 50, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 85%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="diplomes" className="relative px-5 sm:px-10 py-10 sm:py-20 max-w-[1200px] mx-auto">
      <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-3 flex items-center gap-2"><GraduationCap size={14} />— {t('Formation', 'Education')}</div>
      <h2 className="font-display font-bold tracking-tighter leading-[0.95] text-[clamp(32px,6vw,80px)] mb-6 sm:mb-10">{t("Mes diplômes", 'My')} <span className="accent-serif">{t("d'État", 'state diplomas')}</span></h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
        {items.map(({ Ic, tag, name, sub, d }) => (
          <div key={name} className="dp-c rounded-[24px] border border-line bg-bg2 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="w-12 h-12 rounded-2xl bg-gold text-ongold flex items-center justify-center"><Ic size={24} /></span>
              <span className="font-mono text-[10px] tracking-wider uppercase px-3 py-1 rounded-full border border-line text-gold">{tag}</span>
            </div>
            <h3 className="font-display font-bold text-2xl tracking-tight">{name}</h3>
            <div className="text-sm text-gold font-mono mt-1">{sub}</div>
            <p className="mt-3 text-sm text-muted leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
