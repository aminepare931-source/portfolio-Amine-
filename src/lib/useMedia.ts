import { useEffect, useState } from 'react'
/** true si l'écran est étroit (téléphone). */
export function useIsMobile(max = 767) {
  const q = `(max-width: ${max}px)`
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q), on = () => setM(mq.matches)
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on)
  }, [q])
  return m
}
