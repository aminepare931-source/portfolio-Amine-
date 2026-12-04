import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'

/** Bande de gros mots qui défilent à l'horizontale selon le scroll (sens alterné). */
export default function ScrollWords({ words, rev = false, fill = false }: { words: string[]; rev?: boolean; fill?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const line = [...words, ...words, ...words].map((w, i) => (
    <span key={i} className={`px-6 sm:px-10 ${fill ? 'text-gold' : 'outline-text'}`}>{w}<i className="not-italic text-gold mx-6 sm:mx-10" style={{ WebkitTextStroke: 0 }}>✦</i></span>
  ))
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.sw', { xPercent: rev ? -40 : 0 }, { xPercent: rev ? 0 : -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.5 } })
    }, root)
    return () => ctx.revert()
  }, [rev])
  return (
    <div ref={root} className="overflow-hidden py-6 sm:py-10 select-none" aria-hidden>
      <div className="sw whitespace-nowrap font-display font-bold tracking-tighter leading-none text-[clamp(64px,13vw,200px)] w-max">{line}</div>
    </div>
  )
}
