import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { fmt } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const W = 340
const L = 34, R = 8, T = 14
const INK = '#18261C'
const GRID = '#DCE6CC'
const SKIN = '#1F4D2E'
const fills = { mute: '#B9C7A3', leaf: SKIN, ink: INK }
const label = { fontSize: 10.5, fill: 'rgba(24,38,28,.6)' }

/* 1. Diagram batang: zona hambat per kelompok, lengkap dengan simpangan baku dan 3 ulangan */
export function BarChart({ data, active, onSelect, max = 25 }) {
  const ref = useRef(null)
  const H = 260, B = 30
  const pw = W - L - R, ph = H - T - B
  const y = (v) => T + ph - (v / max) * ph
  const slot = pw / data.length
  const bw = slot * 0.56

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      tl.from('[data-b]', { scaleY: 0, transformOrigin: '50% 100%', duration: 1, stagger: 0.09, ease: 'power3.out' })
        .from('[data-e]', { opacity: 0, duration: 0.5, stagger: 0.05 }, '-=0.3')
    },
    { scope: ref }
  )

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
      aria-label="Bar chart of inhibition zone diameters for each treatment group">
      {[0, 5, 10, 15, 20, 25].map((t) => {
        const thr = t === 10 || t === 15 || t === 20
        return (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={thr ? SKIN : GRID} strokeOpacity={thr ? 0.4 : 1}
              strokeDasharray={thr ? '4 4' : undefined} />
            <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...label}>{t}</text>
          </g>
        )
      })}
      {data.map((d, i) => {
        const cx = L + slot * (i + 0.5)
        const h = Math.max(0, (d.zone / max) * ph)
        const on = i === active
        return (
          <g key={d.id} opacity={on ? 1 : 0.4} style={{ transition: 'opacity .3s' }}>
            <rect data-b x={cx - bw / 2} y={y(d.zone)} width={bw} height={h} rx="5" fill={fills[d.tone]} />
            <g data-e>
              {d.sd > 0 && (
                <>
                  <line x1={cx} x2={cx} y1={y(d.zone - d.sd)} y2={y(d.zone + d.sd)} stroke={INK} strokeWidth="1.3" />
                  <line x1={cx - 4} x2={cx + 4} y1={y(d.zone + d.sd)} y2={y(d.zone + d.sd)} stroke={INK} strokeWidth="1.3" />
                  <line x1={cx - 4} x2={cx + 4} y1={y(d.zone - d.sd)} y2={y(d.zone - d.sd)} stroke={INK} strokeWidth="1.3" />
                </>
              )}
              {d.reps.map((r, k) => (
                <circle key={k} cx={cx + (k - 1) * 7} cy={y(r)} r="2.6" fill="#F2F6EA" stroke={INK} strokeWidth="1" />
              ))}
              <text x={cx} y={y(d.zone + d.sd) - 7} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>{fmt(d.zone)}</text>
            </g>
            <text x={cx} y={H - 10} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>{d.id}</text>
          </g>
        )
      })}
      {data.map((d, i) => (
        <rect key={d.id} x={L + slot * i} y={T} width={slot} height={ph + B} fill="transparent"
          className="cursor-pointer" tabIndex={0} role="button" aria-label={`Show details for ${d.id}`}
          onClick={() => onSelect(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(i)} />
      ))}
    </svg>
  )
}

/* 2. Diagram garis: konsentrasi ekstrak vs zona hambat */
export function DoseChart({ points, refLine, refLabel, max = 25 }) {
  const ref = useRef(null)
  const H = 240, B = 30
  const pw = W - L - R, ph = H - T - B
  const xMax = Math.max(...points.map((p) => p.x))
  const x = (v) => L + 14 + (v / xMax) * (pw - 28)
  const y = (v) => T + ph - (v / max) * ph
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(p.x)} ${y(p.y)}`).join(' ')
  const area = `${d} L${x(xMax)} ${y(0)} L${x(0)} ${y(0)} Z`

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
      tl.fromTo('[data-line]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
        .from('[data-area]', { opacity: 0, duration: 0.8 }, '-=0.8')
        .from('[data-pt]', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.12, ease: 'back.out(2)' }, '-=1.2')
        .from('[data-ref]', { opacity: 0, duration: 0.6 }, '-=0.4')
    },
    { scope: ref }
  )

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img"
      aria-label="Line chart of extract concentration versus inhibition zone">
      {[0, 5, 10, 15, 20, 25].map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...label}>{t}</text>
        </g>
      ))}
      <g data-ref>
        <line x1={L} x2={W - R} y1={y(refLine)} y2={y(refLine)} stroke={INK} strokeDasharray="5 4" />
        <text x={W - R} y={y(refLine) - 6} textAnchor="end" fontSize="10.5" fontWeight="600" fill={INK}>{refLabel}</text>
      </g>
      <path data-area d={area} fill="#CFE66B" fillOpacity=".4" />
      <path data-line d={d} pathLength="1" strokeDasharray="1" fill="none" stroke={SKIN} strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p) => (
        <g key={p.x}>
          <circle data-pt cx={x(p.x)} cy={y(p.y)} r="5.5" fill={SKIN} stroke="#F2F6EA" strokeWidth="2" />
          <text x={x(p.x)} y={y(p.y) - 12} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>{fmt(p.y)}</text>
          <text x={x(p.x)} y={H - 10} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={INK}>{fmt(p.x, p.x % 1 ? 1 : 0)}%</text>
        </g>
      ))}
    </svg>
  )
}

/* 3. Diagram titik dan garis untuk pH dan busa, dengan pita atau garis batas SNI */
export function PhysChart({ data, yMin, yMax, ticks, band, line, refLabel, decimals = 2 }) {
  const ref = useRef(null)
  const H = 220, B = 30
  const pw = W - L - R, ph = H - T - B
  const n = data.length
  const x = (i) => L + (pw * (i + 0.5)) / n
  const y = (v) => T + ph - ((v - yMin) / (yMax - yMin)) * ph
  const d = data.map((p, i) => `${i ? 'L' : 'M'}${x(i)} ${y(p.v)}`).join(' ')

  useGSAP(
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 82%', once: true } })
      tl.fromTo('[data-line]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut' })
        .from('[data-pt]', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, stagger: 0.1, ease: 'back.out(2)' }, '-=0.9')
    },
    { scope: ref }
  )

  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={refLabel}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...label}>{t}</text>
        </g>
      ))}
      {band && (
        <g>
          <rect x={L} y={y(band[1])} width={pw} height={y(band[0]) - y(band[1])} fill="#CFE66B" fillOpacity=".3" />
          <text x={L + 8} y={y(band[1]) + 14} fontSize="10.5" fontWeight="600" fill={SKIN}>{refLabel}</text>
        </g>
      )}
      {line != null && (
        <g>
          <line x1={L} x2={W - R} y1={y(line)} y2={y(line)} stroke={INK} strokeDasharray="5 4" />
          <text x={L + 8} y={y(line) - 6} fontSize="10.5" fontWeight="600" fill={INK}>{refLabel}</text>
        </g>
      )}
      <path data-line d={d} pathLength="1" strokeDasharray="1" fill="none" stroke={SKIN} strokeWidth="2.5"
        strokeLinecap="round" strokeLinejoin="round" />
      {data.map((p, i) => (
        <g key={p.id}>
          <line x1={x(i)} x2={x(i)} y1={y(p.v - p.sd)} y2={y(p.v + p.sd)} stroke={INK} strokeWidth="1.3" />
          <circle data-pt cx={x(i)} cy={y(p.v)} r="5.5" fill={SKIN} stroke="#F2F6EA" strokeWidth="2" />
          <text x={x(i)} y={y(p.v + p.sd) - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>{fmt(p.v, decimals)}</text>
          <text x={x(i)} y={H - 10} textAnchor="middle" fontSize="12" fontWeight="600" fill={INK}>{p.id}</text>
        </g>
      ))}
    </svg>
  )
}
