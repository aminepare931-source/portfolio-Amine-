import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, Code2, ShieldCheck, Wallet, Bot, MapPin, Globe, Terminal, Building2 } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
import { FloatSymbols } from './SvgBits'
const HI = [GraduationCap, Code2, ShieldCheck, Wallet, Bot, Building2, MapPin]
const PI = [Globe, ShieldCheck, Terminal]
import { useLanguage } from '../context/LanguageContext'
import Magnetic from './motion/Magnetic'

export default function AboutPhotos({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const H = [
    t('Bac Pro Énergie Solaire, BEP et BEPC', 'Pro Bac in Solar Energy, BEP and BEPC'),
    t('Je code en TypeScript, Python, C/C++, PHP et Go', 'I code in TypeScript, Python, C/C++, PHP and Go'),
    t('Je teste la sécurité de mes applis (OWASP, APIs, JWT)', 'I test the security of my apps (OWASP, APIs, JWT)'),
    t('Je branche le Mobile Money : CinetPay, Orange, Moov', 'I plug in Mobile Money: CinetPay, Orange, Moov'),
    t('Beaucoup d’IA : bots WhatsApp, Gemini, automatisation', 'A lot of AI: WhatsApp bots, Gemini, automation'),
    t('Je dirige AMINE DIGITAL, mon entreprise de digitalisation', 'I run AMINE DIGITAL, my digitalisation company'),
    t('À Bobo-Dioulasso, je travaille avec toute l’Afrique et à distance', 'Based in Bobo-Dioulasso, working across Africa and remotely'),
  ]
  const P = [
    [t('Beau et simple', 'Nice and simple'), t('Je veux que ce soit joli, mais surtout facile à utiliser.', 'I want it to look good, but above all to be easy to use.')],
    [t('La sécurité d’abord', 'Security first'), t('Avant de mettre en ligne, je vérifie que rien n’est ouvert aux pirates.', 'Before going live, I check that nothing is open to hackers.')],
    [t('Le bon outil', 'The right tool'), t('Je ne reste pas bloqué sur un seul langage : je prends celui qui va bien pour le projet.', 'I’m not stuck on one language: I pick the one that fits the project.')],
  ]
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.ab-img1', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: root.current, start: 'top 70%' } })
      gsap.to('.ab-img1 img', { yPercent: -10, scale: 1.1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.ab-img2', { scale: 0, rotate: -12, duration: 0.9, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.ab-img2', start: 'top 90%' } })
      gsap.to('.ab-img2', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.ab-t', { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, scrollTrigger: { trigger: '.ab-txt', start: 'top 80%' } })
      gsap.from('.ab-h', { x: -30, opacity: 0, stagger: 0.07, duration: 0.6, scrollTrigger: { trigger: '.ab-hl', start: 'top 85%' } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} className="relative px-5 sm:px-10 py-8 sm:py-24 max-w-[1400px] mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">
      <FloatSymbols items={[{ s: 'code', x: '46%', y: '4%', size: 70 }, { s: 'bolt', x: '92%', y: '40%', size: 56, speed: 1.6, color: '#1a82ff' }, { s: 'braces', x: '2%', y: '78%', size: 64, speed: 0.7, color: '#1a82ff' }]} />
      <div className="relative pb-16 sm:pb-0">
        <div className="ab-img1 relative overflow-hidden rounded-[28px] aspect-[4/4.2] sm:aspect-[4/5] border border-line">
          <img src="/assets/about1.jpg" alt="Mouhamed Amine Paré" className="absolute inset-0 w-full h-full object-cover scale-105" />
          <div className="absolute bottom-4 left-4 px-4 py-2 rounded-full bg-bg/70 backdrop-blur font-mono text-xs">📍 Bobo-Dioulasso, Burkina Faso 🇧🇫</div>
        </div>
        <div className="ab-img2 absolute -bottom-2 right-[-2%] sm:-right-10 w-[44%] aspect-square rounded-full overflow-hidden border-[6px] border-bg ring-2 ring-gold">
          <img src="/assets/about2.jpg" alt="" className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="ab-txt">
        <div className="ab-t font-mono text-xs tracking-[0.25em] uppercase text-gold mb-5">— {t('Qui je suis', 'Who I am')}</div>
        <p className="ab-t font-display font-semibold text-2xl sm:text-4xl leading-tight tracking-tight">
          {t('Je suis développeur autodidacte, et je dirige ma propre entreprise.', 'I’m a self-taught developer, and I run my own company.')}
        </p>
        <p className="ab-t mt-5 text-muted text-base sm:text-lg leading-relaxed">
          {t('Ça fait 4 ans que je code. Avant, je faisais du graphisme et de la vente en ligne, puis je me suis mis au code et je ne me suis plus arrêté. Aujourd’hui je fais des sites, des applications et beaucoup d’IA. J’ai aussi créé AMINE DIGITAL, mon entreprise de digitalisation, et c’est moi qui la gère.', 'I’ve been coding for 4 years. Before that I did graphic design and online selling, then I got into code and never stopped. Today I build websites, apps and a lot of AI. I also created AMINE DIGITAL, my digitalisation company, and I run it myself.')}
        </p>
        <ul className={`ab-hl mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-3 ${compact ? 'hidden sm:grid' : ''}`}>
          {H.map((h, i) => { const Ic = HI[i]; return <li key={h} className="ab-h flex gap-3 items-start text-sm text-ink/85"><Ic size={18} className="text-gold shrink-0 mt-0.5" />{h}</li> })}
        </ul>
        <div className={`mt-8 grid gap-3 ${compact ? 'hidden sm:grid' : ''}`}>
          {P.map(([a, b], i) => { const Ic = PI[i]; return <div key={a} className="ab-t flex gap-4 rounded-2xl border border-line p-5 bg-bg2/50"><span className="w-11 h-11 rounded-xl bg-gold/15 text-gold flex items-center justify-center shrink-0"><Ic size={22} /></span><div><div className="font-display font-bold text-lg">{a}</div><div className="text-sm text-muted mt-1">{b}</div></div></div> })}
        </div>
        <div className="ab-t mt-8 flex flex-wrap gap-3">
          <Magnetic><a href={lang === 'en' ? '/assets/cv-en.pdf' : '/assets/cv.pdf'} target="_blank" rel="noreferrer" className="inline-flex px-7 py-4 rounded-full bg-gold text-ongold font-bold text-sm">{t('Télécharger mon CV', 'Download my CV')} ↓</a></Magnetic>
          <Magnetic><Link to="/contact" className="inline-flex px-7 py-4 rounded-full border border-line font-semibold text-sm hover:border-gold transition-colors">{t('Me contacter', 'Contact me')}</Link></Magnetic>
        </div>
      </div>
    </section>
  )
}
