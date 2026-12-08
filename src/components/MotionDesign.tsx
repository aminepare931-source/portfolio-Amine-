import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

export default function MotionDesign() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const F = [
    [t('Storytelling visuel', 'Visual storytelling'), t('Chaque scène raconte quelque chose — pas juste du mouvement pour faire joli.', 'Every scene tells something — not motion for its own sake.')],
    [t('Production rapide', 'Fast turnaround'), t("De l'idée à la vidéo livrée, en autonomie complète — écriture, animation, montage.", 'From idea to delivered video, fully self-produced — writing, animation, editing.')],
    [t('Sur-mesure pour la marque', 'Tailored to the brand'), t('Couleurs, rythme et ton adaptés à chaque entreprise, pas un template générique.', 'Colors, pacing and tone fitted to each business — never a generic template.')],
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.md-c', { y: 60, opacity: 0, stagger: 0.12, duration: 0.8, scrollTrigger: { trigger: root.current, start: 'top 70%' } })
      gsap.from('.md-av', { x: 120, rotate: 10, opacity: 0, duration: 1, ease: 'back.out(1.4)', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="motion-design" className="px-5 sm:px-10 py-10 sm:py-24 max-w-[1400px] mx-auto">
      <div className="keep-dark relative rounded-[36px] border border-line overflow-hidden p-7 sm:p-14" style={{ background: 'linear-gradient(150deg, rgba(26,130,255,.25), #0a1432 60%)' }}>
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-5">✦ {t('Nouvelle compétence', 'New skill')}</div>
        <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)] max-w-3xl">Motion <span className="accent-serif">design</span></h2>
        <p className="mt-6 max-w-xl text-lg text-ink/80">{t("Animation, storytelling visuel et vidéos publicitaires — produits en autonomie pour donner vie aux marques et aux idées.", 'Animation, visual storytelling and ad videos — self-produced to bring brands and ideas to life.')}</p>
        <div className="mt-6 sm:mt-10 grid md:grid-cols-3 gap-3 sm:gap-4 relative z-10">
          {F.map(([a, b]) => <div key={a} className="md-c rounded-2xl border border-line bg-bg/50 p-6"><div className="font-display font-bold text-xl mb-2">{a}</div><div className="text-sm text-muted leading-relaxed">{b}</div></div>)}
        </div>
        <Magnetic className="mt-10"><a href="https://wa.me/22654412618?text=Bonjour%20Amine%2C%20je%20souhaite%20discuter%20d%27un%20projet%20motion%20design" target="_blank" rel="noreferrer" className="inline-flex px-7 py-4 rounded-full bg-gold text-ongold font-bold text-sm">{t("Discuter d'un projet", 'Discuss a project')} ↗</a></Magnetic>
        <img src="/assets/avatar/hold.webp" alt="" className="md-av hidden lg:block absolute right-8 top-6 w-72" />
      </div>
    </section>
  )
}
