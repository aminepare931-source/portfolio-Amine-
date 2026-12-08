import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Mail, Send, FileText, Github, Linkedin, Facebook, Link2 } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
const SOC: Record<string, any> = { GitHub: Github, LinkedIn: Linkedin, Facebook, 'CV PDF': FileText }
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
    <section ref={root} id="contact" className="keep-dark relative overflow-hidden px-5 sm:px-10 pt-14 sm:pt-28 pb-10 sm:pb-16 mt-6 sm:mt-10" style={{ background: 'linear-gradient(180deg, #050b1f, #0446b0 60%, #0068e8)' }}>
      <div className="max-w-[1400px] mx-auto relative">
        <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-6">— {t('Une idée, un projet ?', 'An idea, a project?')}</div>
        <h2 className="font-display font-bold tracking-[-0.05em] leading-[0.85] text-[clamp(44px,13.2vw,230px)]">
          <span className="w-mask block"><span className="ct-w w-in">{t('PARLONS', 'LET’S')}</span></span>
          <span className="w-mask block"><span className="ct-w w-in outline-text">{t('ENSEMBLE', 'TALK')}<span className="text-gold" style={{ WebkitTextStroke: 0 }}>.</span></span></span>
        </h2>
        <div className="ct-av relative mt-10 ml-auto mr-2 w-[56vw] sm:mt-0 sm:absolute sm:right-4 sm:bottom-[-4%] sm:w-[22vw] max-w-[340px] pointer-events-none">
          <img src="/assets/contact-avatar.jpg" alt="Mouhamed Amine Paré" className="w-full aspect-[4/5] object-cover object-top rounded-[28px] border-4 border-white/30" />
          <img src="/assets/avatar/thumbs.webp" alt="" className="floaty absolute -left-[28%] -bottom-[6%] w-[52%]" />
        </div>
        <div className="mt-12 flex flex-wrap gap-3 relative z-10">
          <Magnetic className="ct-b"><a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(t('Bonjour Amine, je souhaite discuter d’un projet', 'Hello Amine, I’d like to discuss a project'))}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 px-8 py-5 rounded-full bg-gold text-ongold font-bold"><MessageCircle size={19} />WhatsApp ↗</a></Magnetic>
          <Magnetic className="ct-b"><a href={`mailto:${s.email}`} className="inline-flex items-center gap-2.5 px-8 py-5 rounded-full bg-ink text-bg font-bold"><Mail size={19} />{t('Écrire un e-mail', 'Send an email')}</a></Magnetic>
          <Magnetic className="ct-b"><Link to="/contact" className="inline-flex items-center gap-2.5 px-8 py-5 rounded-full border border-white/40 font-semibold backdrop-blur"><Send size={19} />{t('Formulaire', 'Contact form')}</Link></Magnetic>
        </div>
        <div className="ct-b mt-10 font-mono text-sm text-white/70">{s.email} · {s.phone}</div>
        <div className="ct-b mt-4 flex flex-wrap gap-3 text-sm font-mono relative z-10">
          {[['GitHub', 'https://github.com/aminepare931-source'], ['LinkedIn', s.linkedin], ['TikTok', s.tiktok], ['Facebook', s.facebook], [s.store_label || 'Boutique', s.store_url], ['CV PDF', '/assets/cv.pdf']].filter(([, u]) => u).map(([n, u]) => <a key={n as string} href={u as string} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 hover:bg-white hover:text-bg transition-colors">{(() => { const Ic = SOC[n as string] || Link2; return <Ic size={15} /> })()}{n}</a>)}
        </div>
      </div>
    </section>
  )
}
