import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../../lib/motion'

export default function Progress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (s) => gsap.set(bar.current, { scaleX: s.progress }),
    })
    return () => st.kill()
  }, [])
  return <div ref={bar} className="fixed top-0 left-0 right-0 h-[3px] z-[110] origin-left bg-gradient-to-r from-blue to-gold" style={{ transform: 'scaleX(0)' }} />
}
