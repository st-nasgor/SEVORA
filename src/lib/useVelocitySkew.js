import { useEffect } from 'react'
import gsap from 'gsap'
import { scroll } from './scroll'

// Elemen miring tipis mengikuti kecepatan scroll, lalu kembali tegak saat berhenti.
export function useVelocitySkew(ref, max = 2.5, k = 0.12) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const set = gsap.quickTo(el, 'skewY', { duration: 0.5, ease: 'power3' })
    const tick = () => set(gsap.utils.clamp(-max, max, scroll.velocity * k))
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      gsap.set(el, { skewY: 0 })
    }
  }, [ref, max, k])
}
