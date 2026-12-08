import { useEffect, useState } from 'react'
import { ScrollTrigger, scrollToId } from '../lib/motion'
import { useLanguage } from '../context/LanguageContext'

/** Indicateur latéral des sections : montre où on est et permet d'y sauter. */
export default function SideDots({ ids }: { ids: [string, string, string][] }) {
  const [active, setActive] = useState(ids[0][0])
  const { t } = useLanguage()
  useEffect(() => {
    const trig = ids.map(([id]) => ScrollTrigger.create({ trigger: `#${id}`, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setActive(id) }))
    return () => trig.forEach((x) => x.kill())
  }, [ids])
  return (
    <nav className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-[90] flex-col gap-3 items-end" aria-label="Sections">
      {ids.map(([id, fr, en]) => { const label = t(fr, en); return (
        <button key={id} onClick={() => scrollToId(id)} className="group flex items-center gap-3" aria-label={label}>
          <span className={`font-mono text-[10px] tracking-widest uppercase transition-all duration-300 ${active === id ? 'opacity-100 text-gold' : 'opacity-0 group-hover:opacity-100 text-muted'}`}>{label}</span>
          <span className={`block rounded-full transition-all duration-300 ${active === id ? 'w-7 h-[3px] bg-gold' : 'w-2 h-2 bg-ink/30 group-hover:bg-ink'}`} />
        </button>
      )})}
    </nav>
  )
}
