import { useRef } from 'react'
import { cn } from '@/lib/utils'

// Gaya "SpotlightCard" ala React Bits: cahaya mengikuti jari/kursor.
export default function SpotlightCard({ children, className }) {
  const ref = useRef(null)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerDown={move}
      className={cn('group relative overflow-hidden rounded-2xl border border-mist bg-white/70 p-5', className)}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100"
        style={{ background: 'radial-gradient(240px circle at var(--x) var(--y), rgba(207,230,107,.55), transparent 70%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
