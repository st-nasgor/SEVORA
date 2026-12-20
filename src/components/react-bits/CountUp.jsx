import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Gaya "CountUp" ala React Bits: angka naik saat masuk layar.
export default function CountUp({ to, decimals = 0, suffix = '', className }) {
  const ref = useRef(null)
  const show = (v) => v.toFixed(decimals).replace('.', ',') + suffix
  useGSAP(
    () => {
      const o = { v: 0 }
      gsap.to(o, {
        v: to,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
        onUpdate: () => { ref.current.textContent = show(o.v) },
      })
    },
    { scope: ref }
  )
  return <span ref={ref} className={className}>{show(0)}</span>
}
