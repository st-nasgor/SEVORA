import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Judul naik dari balik "topeng", baris demi baris.
export default function MaskLines({ lines, as: Tag = 'h2', className, delay = 0, onScroll = true }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll('[data-l]'), {
        yPercent: 110, duration: 1, stagger: 0.12, delay, ease: 'power4.out',
        scrollTrigger: onScroll ? { trigger: ref.current, start: 'top 88%', once: true } : undefined,
      })
    },
    { scope: ref }
  )
  return (
    <Tag ref={ref} className={className} aria-label={lines.join(' ')}>
      {lines.map((l, i) => (
        <span key={i} aria-hidden="true" className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
          <span data-l className="block">{l}</span>
        </span>
      ))}
    </Tag>
  )
}
