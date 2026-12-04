import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'

const SYMS: Record<string, JSX.Element> = {
  code: <path d="M16 18 6 30l10 12M44 18l10 12-10 12M36 12 24 48" />,
  braces: <path d="M22 12c-8 0-8 6-8 10s0 8-6 8c6 0 6 4 6 8s0 10 8 10M38 12c8 0 8 6 8 10s0 8 6 8c-6 0-6 4-6 8s0 10-8 10" />,
  cursor: <path d="M14 10l30 14-13 4-4 14z" />,
  bolt: <path d="M34 6 14 34h14l-4 20 22-30H32z" />,
  hash: <path d="M22 10l-4 40M42 10l-4 40M10 22h44M8 38h44" />,
  ring: <><circle cx="30" cy="30" r="20" /><circle cx="30" cy="30" r="8" /></>,
  wifi: <path d="M6 24c14-14 38-14 52 0M16 33c8-8 24-8 32 0M26 42c3-3 9-3 12 0" />,
  star: <path d="M30 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17L6 24l17-2z" />,
}

/** Symboles SVG qui flottent à des vitesses différentes pendant le scroll (parallaxe). */
export function FloatSymbols({ items }: { items: { s: keyof typeof SYMS; x: string; y: string; size?: number; speed?: number; color?: string }[] }) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.fs').forEach((el) => {
        const sp = +(el.dataset.speed || 1)
        gsap.fromTo(el, { y: 120 * sp, rotate: -20 * sp }, { y: -160 * sp, rotate: 25 * sp, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
      {items.map((it, i) => (
        <svg key={i} className="fs absolute" data-speed={it.speed ?? 1} style={{ left: it.x, top: it.y, width: it.size ?? 64, height: it.size ?? 64, color: it.color ?? '#ffc933' }} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".55">{SYMS[it.s]}</svg>
      ))}
    </div>
  )
}

/** Trait SVG qui se dessine tout seul en fonction du scroll. */
export function DrawDivider({ className = '' }: { className?: string }) {
  const root = useRef<SVGSVGElement>(null)
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.dd-p', { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'bottom 40%', scrub: true } })
      gsap.fromTo('.dd-d', { scale: 0 }, { scale: 1, transformOrigin: 'center', stagger: 0.2, ease: 'back.out(3)', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'top 40%', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <svg ref={root} className={`w-full h-24 sm:h-32 ${className}`} viewBox="0 0 1200 120" fill="none" preserveAspectRatio="none" aria-hidden>
      <path className="dd-p" pathLength={1} strokeDasharray="1" d="M0 60 C 150 0, 250 120, 400 60 S 650 0, 800 60 S 1050 120, 1200 60" stroke="url(#dg)" strokeWidth="3" strokeLinecap="round" />
      {[0.33, 0.66].map((k, i) => <circle key={i} className="dd-d" cx={1200 * k} cy={60} r="8" fill="#ffc933" />)}
      <defs><linearGradient id="dg" x1="0" x2="1"><stop stopColor="#1a82ff" /><stop offset="1" stopColor="#ffc933" /></linearGradient></defs>
    </svg>
  )
}
