import { useLayoutEffect, useRef, useState } from 'react'
import { Award, BadgeCheck, ExternalLink, X } from 'lucide-react'
import { gsap, prefersReduced } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'
import { CERTS } from '../data/certsData'
import { FloatSymbols } from './SvgBits'

export default function Certifications({ compact = false }: { compact?: boolean }) {
  const { t, lang } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<string | null>(null)
  const list = compact ? CERTS.slice(0, 3) : CERTS
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.ce-h', { yPercent: 110, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: root.current, start: 'top 80%' } })
      gsap.utils.toArray<HTMLElement>('.ce-c').forEach((el, i) => gsap.from(el, { y: 60, opacity: 0, rotate: i % 2 ? 2 : -2, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }))
      gsap.to('.ce-badge', { rotate: 360, duration: 24, repeat: -1, ease: 'none' })
    }, root)
    return () => ctx.revert()
  }, [list.length])
  const cur = CERTS.find((c) => c.id === open)
  return (
    <section ref={root} id="certifications" className="relative px-5 sm:px-10 py-12 sm:py-24 max-w-[1200px] mx-auto">
      <FloatSymbols items={[{ s: 'hash', x: '92%', y: '8%', size: 56 }, { s: 'cursor', x: '2%', y: '60%', size: 54, speed: 1.3, color: '#1a82ff' }]} />
      <div className="font-mono text-xs tracking-[0.25em] uppercase text-gold mb-4 flex items-center gap-2"><Award size={14} />— {t('Preuves', 'Proof')}</div>
      <h2 className="font-display font-bold tracking-tighter leading-[0.9] text-[clamp(40px,8vw,120px)] mb-8 sm:mb-14">
        <span className="w-mask block"><span className="ce-h w-in">{t('Mes', 'My')} <span className="accent-serif">{t('certifications', 'certifications')}</span></span></span>
      </h2>

      {list.length === 0 ? (
        <div className="relative overflow-hidden rounded-[28px] border border-line p-8 sm:p-14 flex flex-col sm:flex-row items-center gap-8 bg-bg2">
          <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="ce-badge absolute inset-0 w-full h-full text-gold"><circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity=".5" strokeDasharray="2 4" strokeWidth="1" /></svg>
            <Award size={44} className="text-gold" />
          </div>
          <div className="text-center sm:text-left">
            <div className="font-display font-bold text-2xl sm:text-4xl tracking-tight">{t('Bientôt ici', 'Coming soon')}</div>
            <p className="mt-2 text-muted text-base sm:text-lg max-w-xl">{t('Mes certifications arrivent. En attendant, mes projets et mon parcours parlent pour moi.', 'My certifications are on their way. Meanwhile, my projects and journey speak for themselves.')}</p>
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {list.map((c) => (
            <article key={c.id} className="ce-c group relative rounded-[24px] border border-line bg-bg2 p-6 flex flex-col gap-4 overflow-hidden">
              <div className="flex items-start justify-between">
                <span className="w-12 h-12 rounded-2xl bg-gold text-ongold flex items-center justify-center"><Award size={24} /></span>
                <span className="font-mono text-xs text-gold">{c.year}</span>
              </div>
              {c.img && <button onClick={() => setOpen(c.id)} data-cursor className="block overflow-hidden rounded-xl border border-line"><img src={c.img} alt={c.name} loading="lazy" className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-700" /></button>}
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-tight">{c.name}</h3>
                <div className="mt-1 flex items-center gap-1.5 text-sm text-muted"><BadgeCheck size={15} className="text-gold" />{c.org}</div>
                {(lang === 'en' ? c.desc_en : c.desc_fr) && <p className="mt-2 text-sm text-muted">{lang === 'en' ? c.desc_en : c.desc_fr}</p>}
              </div>
              {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 text-sm text-gold font-semibold">{t('Vérifier', 'Verify')} <ExternalLink size={14} /></a>}
            </article>
          ))}
        </div>
      )}

      {cur?.img && (
        <div className="fixed inset-0 z-[200] bg-black/85 flex items-center justify-center p-4" onClick={() => setOpen(null)}>
          <button className="absolute top-5 right-5 w-11 h-11 rounded-full bg-gold text-ongold flex items-center justify-center" aria-label="Close"><X size={20} /></button>
          <img src={cur.img} alt={cur.name} className="max-h-[88vh] max-w-full rounded-xl" />
        </div>
      )}
    </section>
  )
}
