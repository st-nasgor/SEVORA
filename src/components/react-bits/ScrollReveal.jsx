import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Gaya "ScrollReveal" ala React Bits: kata-kata menyala satu per satu mengikuti scroll.
export default function ScrollReveal({ text, className }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.fromTo(
        ref.current.querySelectorAll('[data-w]'),
        { opacity: 0.14 },
        {
          opacity: 1, stagger: 0.12, ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 55%', scrub: true },
        }
      )
    },
    { scope: ref }
  )
  return (
    <p ref={ref} className={className}>
      {text.split(' ').map((w, i) => (
        <span key={i} data-w className="mr-[0.25em] inline-block">{w}</span>
      ))}
    </p>
  )
}
