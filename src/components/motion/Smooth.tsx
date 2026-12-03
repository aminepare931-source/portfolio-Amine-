import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReduced, setLenis, scrollToId, lenis } from '../../lib/motion'

/** Scroll fluide (Lenis) branché sur GSAP ScrollTrigger + gestion des ancres entre pages. */
export default function Smooth() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (prefersReduced()) return
    const l = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    setLenis(l)
    l.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => l.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); setLenis(null) }
  }, [])

  useEffect(() => {
    const go = () => {
      if (hash) { if (scrollToId(hash.slice(1))) return }
      if (lenis) lenis.scrollTo(0, { immediate: true }); else window.scrollTo(0, 0)
    }
    const id = setTimeout(() => { go(); ScrollTrigger.refresh() }, hash ? 350 : 60)
    return () => clearTimeout(id)
  }, [pathname, hash])

  return null
}
