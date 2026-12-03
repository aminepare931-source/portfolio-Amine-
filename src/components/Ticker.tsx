import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/motion'

const A = ['React', 'TypeScript', 'Node.js', 'Supabase', 'Python', 'IA & Gemini', 'Mobile Money', 'Cybersécurité']
const B = ['Sites web', 'Applications', 'E-commerce', 'Automatisation', 'Motion design', 'WhatsApp API', 'Cloudflare', 'Marketing digital']

function Row({ items, rev, outline }: { items: string[]; rev?: boolean; outline?: boolean }) {
  const list = [...items, ...items, ...items, ...items]
  return (
    <div className="overflow-hidden">
      <div className={`ticker-track ${rev ? 'ticker-rev' : ''}`}>
        {list.map((w, i) => (
          <span key={i} className={`font-display font-bold text-[clamp(40px,8vw,110px)] leading-none tracking-tight px-5 sm:px-8 whitespace-nowrap flex items-center gap-5 sm:gap-8 ${outline ? 'outline-text' : ''}`}>
            {w}<i className="text-gold not-italic text-[0.5em]" style={{ WebkitTextStroke: 0 }}>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Ticker() {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const skew = gsap.quickTo(root.current, 'skewY', { duration: 0.5, ease: 'power3' })
      ScrollTrigger.create({ onUpdate: (s) => skew(gsap.utils.clamp(-5, 5, s.getVelocity() / -400)) })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <div ref={root} className="py-10 sm:py-16 border-y border-line bg-bg2/60 -rotate-1 scale-[1.03]">
      <Row items={A} /><div className="h-2" /><Row items={B} rev outline />
    </div>
  )
}
