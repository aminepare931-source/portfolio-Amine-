import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProjects, Project } from '../lib/supabase'
import { useIsMobile } from '../lib/useMedia'
import { Globe, ShoppingCart, Smartphone, Share2, Palette, Megaphone, Bot, Building2, BarChart3, Lightbulb, GraduationCap, ShieldCheck } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
const ICONS = [Globe, ShoppingCart, Smartphone, Share2, Palette, Megaphone, Bot, Building2, BarChart3, Lightbulb, GraduationCap, ShieldCheck]
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

// Projets rattachés à chaque service (par mots du nom du projet, dans l'ordre des cartes)
const RELATED: string[][] = [['amine digital', 'fasoko'], ['embf', 'boutikbf'], ['resto', 'drive forward', "n'ba"], [], [], [], ['rachida', 'comparetout', 'autobot'], ['resto', 'drive forward'], ['boutikbf', 'resto'], [], ['permisup', 'math companion'], []]

const DIGITAL = 'https://amine-digital-services.vercel.app'

export default function Services() {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const mobile = useIsMobile()
  const [projects, setProjects] = useState<Project[]>([])
  useEffect(() => { fetchProjects().then(setProjects).catch(() => {}) }, [])
  const relatedFor = (i: number) => (RELATED[i] || []).map((k) => projects.find((p) => p.name.toLowerCase().includes(k))).filter((p): p is Project => !!p).slice(0, 3)

  const S = [
    [t('Sites web & vitrines', 'Websites'), t('Un site rapide, beau et trouvable sur Google.', 'A fast, beautiful site people can find on Google.')],
    [t('E-commerce', 'E-commerce'), t('Boutique en ligne avec paiement Mobile Money.', 'Online shop with Mobile Money payment.')],
    [t('Applications web & mobiles', 'Web & mobile apps'), t('Du besoin à l’application, de bout en bout.', 'From need to app, end to end.')],
    [t('Community management', 'Community management'), t('Vos réseaux animés, régulièrement, avec du contenu.', 'Your social media, active and consistent.')],
    [t('Design graphique', 'Graphic design'), t('Logos, affiches, publications qui se remarquent.', 'Logos, posters and posts that stand out.')],
    [t('Marketing digital', 'Digital marketing'), t('Faire connaître votre activité en ligne.', 'Get your business known online.')],
    [t('Chatbots & IA', 'Chatbots & AI'), t('Réponses automatiques 24h/24 sur WhatsApp.', 'Automatic answers 24/7 on WhatsApp.')],
    [t('Digitalisation', 'Digitalisation'), t('Passer votre entreprise au numérique.', 'Take your business digital.')],
    [t('Suivi d’entreprise', 'Business tracking'), t('Stocks, ventes, clients : tout suivi clairement.', 'Stock, sales, clients: all tracked clearly.')],
    [t('Conseil digital', 'Digital consulting'), t('Les bons outils, sans dépenses inutiles.', 'The right tools, no wasted spend.')],
    [t('Formation', 'Training'), t('Apprendre le digital et le code, pas à pas.', 'Learn digital skills and code, step by step.')],
    [t('Cybersécurité', 'Cybersecurity'), t('Audit et sécurisation de vos applications.', 'Audit and hardening of your apps.')],
  ]

  useLayoutEffect(() => {
    if (prefersReduced() || mobile) return
    const ctx = gsap.context(() => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + 40
      gsap.to(track.current, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
      })
      gsap.to('.sv-bar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), scrub: true } })
      gsap.utils.toArray<HTMLElement>('.sv-card').forEach((c) => {
        gsap.from(c.querySelector('.sv-num'), { yPercent: 40, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: undefined, start: 'left 100%', horizontal: true } as any })
      })
    }, root)
    return () => ctx.revert()
  }, [mobile])

  return (
    <section ref={root} id="services" className={`relative overflow-hidden flex flex-col justify-center ${mobile ? 'py-14' : 'h-[100svh]'}`}>
      <div className="px-5 sm:px-10 mb-8 sm:mb-12 flex items-end justify-between gap-6">
        <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(44px,8vw,120px)]">
          {t('Ce que je', 'What I')}<br /><span className="accent-serif">{t('construis', 'build')}</span>
        </h2>
        <p className="hidden md:block max-w-xs text-sm text-muted">{t('Les services de AMINE DIGITAL, mon entreprise. Faites défiler →', 'Services from AMINE DIGITAL, my company. Keep scrolling →')}</p>
      </div>
      <div ref={track} className={`flex gap-4 sm:gap-6 pl-5 sm:pl-10 pr-10 will-change-transform ${mobile ? 'overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none]' : ''}`}>
        {S.map(([title, desc], i) => { const IM: Record<number, string> = { 1: 'e-commerce', 3: 'community-management', 7: 'digitalisation', 8: 'suivi-entreprise', 9: 'conseil', 10: 'formation' }; return (
          <article key={i} className="keep-dark sv-card snap-start shrink-0 w-[78vw] sm:w-[36vw] lg:w-[26vw] max-w-[480px] min-h-[40vh] sm:h-[52vh] rounded-[28px] border border-line p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group" style={{ background: 'linear-gradient(160deg, #0f2f6b, #0a1432)' }}>
            {IM[i] && <><img src={`/assets/services/${IM[i]}.jpg`} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-45 group-hover:opacity-65 group-hover:scale-105 transition-all duration-700" /><div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-transparent" /></>}
            <div className="relative flex items-start justify-between"><div className="sv-num font-display font-bold text-[clamp(70px,9vw,130px)] leading-none text-transparent" style={{ WebkitTextStroke: '1.5px rgba(234,241,255,.35)' }}>{String(i + 1).padStart(2, '0')}</div>{(() => { const Ic = ICONS[i]; return <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gold text-ongold flex items-center justify-center shrink-0"><Ic size={26} /></span> })()}</div>
            <div className="relative">
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight mb-2 group-hover:text-gold transition-colors">{title}</h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{desc}</p>
              {relatedFor(i).length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-gold/80">{t('Projets', 'Projects')}</span>
                  {relatedFor(i).map((p) => <Link key={p.id} to={`/projets/${p.id}`} className="px-2.5 py-1 rounded-full border border-ink/25 text-xs hover:bg-gold hover:text-ongold hover:border-gold transition-colors">{p.name}</Link>)}
                </div>
              )}
            </div>
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-blue/20 blur-3xl group-hover:bg-gold/30 transition-colors duration-700" />
          </article>
        ) })}
        <a href={DIGITAL} target="_blank" rel="noreferrer" className="shrink-0 w-[78vw] sm:w-[30vw] h-[46vh] sm:h-[52vh] rounded-[28px] bg-gold text-ongold p-8 flex flex-col justify-between">
          <span className="font-mono text-xs tracking-widest">AMINE DIGITAL</span>
          <span className="font-display font-bold text-4xl sm:text-5xl leading-none">{t('Voir tous les services', 'See all services')} ↗</span>
        </a>
      </div>
      <div className="absolute bottom-6 left-5 right-5 sm:left-10 sm:right-10 h-[2px] bg-line hidden sm:block"><div className="sv-bar h-full bg-gold origin-left" style={{ transform: 'scaleX(0)' }} /></div>
    </section>
  )
}
