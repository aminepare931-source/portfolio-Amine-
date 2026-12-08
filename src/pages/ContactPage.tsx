import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/motion'
import { fetchSettings, DEFAULT_SETTINGS, SiteSettings } from '../lib/supabase'
import { useLanguage } from '../context/LanguageContext'
import Magnetic from '../components/motion/Magnetic'
import Seo from '../components/Seo'
import { PAGE_SEO } from '../seoRoutes'

export default function ContactPage() {
  const { t } = useLanguage()
  const root = useRef<HTMLDivElement>(null)
  const [s, setS] = useState<SiteSettings>(DEFAULT_SETTINGS)
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  useEffect(() => { fetchSettings().then(setS) }, [])
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.cp-w', { yPercent: 115, stagger: 0.1, duration: 1, ease: 'power4.out' })
      gsap.from('.cp-f', { y: 40, opacity: 0, stagger: 0.08, duration: 0.7, delay: 0.4 })
    }, root)
    return () => ctx.revert()
  }, [])
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setSent(true)
    window.location.href = `mailto:${s.email}?subject=${encodeURIComponent(f.subject || t('Projet / Opportunité', 'Project / Opportunity'))}&body=${encodeURIComponent(`${t('Nom', 'Name')}: ${f.name}\nEmail: ${f.email}\n\n${f.message}`)}`
    setTimeout(() => setSent(false), 4000)
  }
  const inp = 'w-full bg-transparent border-b border-line focus:border-gold outline-none py-4 text-lg placeholder:text-muted/60 transition-colors'
  return (
    <div ref={root} className="px-5 sm:px-10 pt-32 pb-24 max-w-[1300px] mx-auto min-h-screen">
      <Seo path="/contact" {...PAGE_SEO['/contact']} />
      <h1 className="font-display font-bold tracking-[-0.05em] leading-[0.85] text-[clamp(60px,15vw,220px)] mb-14">
        <span className="w-mask block"><span className="cp-w w-in">{t('Écrivez-', 'Say')}</span></span>
        <span className="w-mask block"><span className="cp-w w-in accent-serif">{t('moi', 'hello')}</span></span>
      </h1>
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-14">
        <form onSubmit={submit} className="cp-f">
          <input required className={inp} placeholder={t('Votre nom', 'Your name')} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
          <input required type="email" className={inp} placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <input className={inp} placeholder={t('Sujet', 'Subject')} value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />
          <textarea required rows={5} className={inp + ' resize-none'} placeholder={t('Parlez-moi de votre projet…', 'Tell me about your project…')} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          <Magnetic className="mt-8"><button className="px-9 py-5 rounded-full bg-gold text-ongold font-bold">{sent ? t('Ouverture de votre messagerie…', 'Opening your mail app…') : t('Envoyer →', 'Send →')}</button></Magnetic>
        </form>
        <div className="cp-f space-y-6">
          <a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(t('Bonjour Amine', 'Hello Amine'))}`} target="_blank" rel="noreferrer" className="block rounded-3xl p-7 bg-gold text-ongold"><div className="font-mono text-xs tracking-widest mb-2">WHATSAPP</div><div className="font-display font-bold text-3xl">{s.phone} ↗</div></a>
          <a href={`mailto:${s.email}`} className="block rounded-3xl p-7 border border-line hover:border-gold transition-colors"><div className="font-mono text-xs tracking-widest text-gold mb-2">EMAIL</div><div className="font-display font-bold text-2xl break-all">{s.email}</div></a>
          <div className="rounded-3xl p-7 border border-line"><div className="font-mono text-xs tracking-widest text-gold mb-2">{t('BASÉ À', 'BASED IN')}</div><div className="font-display font-bold text-2xl">Bobo-Dioulasso, Burkina Faso</div><div className="text-muted mt-1 text-sm">{t('Disponible en remote dans le monde entier.', 'Available remotely worldwide.')}</div></div>
          <div className="flex gap-3 flex-wrap text-sm font-mono">
            {[['GitHub', 'https://github.com/aminepare931-source'], ['LinkedIn', s.linkedin], ['TikTok', s.tiktok], ['Facebook', s.facebook]].filter(([, u]) => u).map(([n, u]) => <a key={n as string} href={u as string} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-full border border-line hover:border-gold">{n}</a>)}
          </div>
        </div>
      </div>
    </div>
  )
}
