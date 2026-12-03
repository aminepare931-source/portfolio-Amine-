import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReduced } from '../lib/motion'

export default function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const num = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (prefersReduced() || sessionStorage.getItem('loaded')) { onDone(); return }
    document.documentElement.classList.add('lenis-stopped')
    const o = { v: 0 }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => { sessionStorage.setItem('loaded', '1'); document.documentElement.classList.remove('lenis-stopped'); onDone() },
      })
      tl.from('.ld-w', { yPercent: 110, stagger: 0.08, duration: 0.7, ease: 'power4.out' })
        .to(o, { v: 100, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(o.v)).padStart(3, '0') } }, 0.2)
        .to('.ld-bar', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, 0.2)
        .to('.ld-content', { opacity: 0, y: -30, duration: 0.35 })
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.05')
    }, root)
    return () => { ctx.revert(); document.documentElement.classList.remove('lenis-stopped') }
  }, [onDone])

  if (typeof window !== 'undefined' && (sessionStorage.getItem('loaded') || prefersReduced())) return null
  return (
    <div ref={root} className="fixed inset-0 z-[200] bg-brand flex items-center justify-center" style={{ background: 'linear-gradient(160deg,#1a82ff,#0068e8 55%,#0446b0)' }}>
      <div className="ld-content w-[min(86vw,720px)]">
        <div className="font-display font-bold text-white leading-none tracking-tight text-[clamp(48px,13vw,140px)]">
          <span className="w-mask"><span className="ld-w w-in">AMINE</span></span><span className="w-mask"><span className="ld-w w-in text-gold">.DEV</span></span>
        </div>
        <div className="mt-6 h-[3px] bg-white/25 overflow-hidden"><div className="ld-bar h-full bg-gold origin-left" style={{ transform: 'scaleX(0)' }} /></div>
        <div className="mt-3 flex justify-between font-mono text-xs text-white/80 tracking-widest"><span>PORTFOLIO 2026</span><span ref={num}>000</span></div>
      </div>
    </div>
  )
}
