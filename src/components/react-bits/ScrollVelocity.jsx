import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { scroll } from '@/lib/scroll'
import { cn } from '@/lib/utils'

// Gaya "ScrollVelocity" ala React Bits: teks berjalan terus, makin cepat saat scroll,
// dan berbalik arah saat scroll ke atas.
export default function ScrollVelocity({ items, speed = 50, reverse = false, className, itemClassName }) {
  const track = useRef(null)

  useEffect(() => {
    const el = track.current
    const dir = reverse ? 1 : -1
    let x = 0
    const tick = (_, dt) => {
      const w = el.scrollWidth / 2
      const step = Math.min(dt, 50) / 1000
      x += dir * speed * step + dir * scroll.velocity * 0.5
      x = gsap.utils.wrap(-w, 0, x)
      gsap.set(el, { x })
    }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [speed, reverse])

  const row = (key) => (
    <div key={key} className="flex shrink-0 items-center">
      {[...items, ...items].map((t, i) => (
        <span key={i} className="flex items-center">
          <span className={cn('whitespace-nowrap px-5', itemClassName)}>{t}</span>
          <span className="size-2 rounded-full bg-current opacity-60" />
        </span>
      ))}
    </div>
  )

  return (
    <div className={cn('overflow-hidden', className)} aria-hidden="true">
      <div ref={track} className="flex w-max will-change-transform">
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
