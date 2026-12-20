import { useRef } from 'react'
import { useVelocitySkew } from '@/lib/useVelocitySkew'

export default function Skew({ children, max = 2.5, className }) {
  const ref = useRef(null)
  useVelocitySkew(ref, max)
  return <div ref={ref} className={className}>{children}</div>
}
