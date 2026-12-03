import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/motion'

/** Curseur personnalisé (souris uniquement) : grossit sur les liens et boutons. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 }), dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' }), ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e: MouseEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY) }
    const over = (e: MouseEvent) => {
      const hot = (e.target as HTMLElement).closest('a,button,[data-cursor]')
      gsap.to(ring.current, { scale: hot ? 1.9 : 1, backgroundColor: hot ? 'rgba(255,201,51,.18)' : 'rgba(255,201,51,0)', duration: 0.3 })
    }
    window.addEventListener('mousemove', move); window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [])

  return (
    <div className="hidden [@media(hover:hover)_and_(pointer:fine)]:block pointer-events-none fixed inset-0 z-[120]">
      <div ref={ring} className="absolute -left-5 -top-5 w-10 h-10 rounded-full border border-gold/70" />
      <div ref={dot} className="absolute -left-[3px] -top-[3px] w-[6px] h-[6px] rounded-full bg-gold" />
    </div>
  )
}
