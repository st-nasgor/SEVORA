const INK = '#18261C'
const SKIN = '#1F4D2E'
const GRID = '#DCE6CC'
const axis = { fontSize: 10, fill: 'rgba(24,38,28,.55)' }

export function DonutChart({ data, total = 17322 }) {
  const r = 62, sw = 22, cx = 170, cy = 92
  const C = 2 * Math.PI * r
  let offset = 0
  return (
    <div>
      <svg viewBox="0 0 340 184" className="w-full" role="img" aria-label="Donut chart of production cost per bar">
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          {data.map((d) => {
            const len = (d.value / total) * C
            const el = (
              <circle key={d.label} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth={sw}
                strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset} />
            )
            offset += len
            return el
          })}
        </g>
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="rgba(24,38,28,.55)">HPP</text>
        <text x={cx} y={cy + 16} textAnchor="middle" fontSize="17" fontWeight="700" fill={INK} fontFamily="Bricolage Grotesque, sans-serif">Rp17,322</text>
      </svg>
      <ul className="mt-1 space-y-1.5 text-xs">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: d.color }} />
            <span className="flex-1 text-ink/70">{d.label}</span>
            <span className="font-semibold tabular-nums">{d.display}</span>
            <span className="w-9 text-right tabular-nums text-ink/55">{d.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PriceWaterfallChart({ data }) {
  const W = 340, H = 232, L = 38, R = 8, T = 24, B = 40
  const pw = W - L - R, ph = H - T - B
  const max = 24000
  const y = (v) => T + ph - (v / max) * ph
  const slot = pw / data.length
  const bw = 30
  const ticks = [0, 8000, 16000, 24000]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Waterfall chart from production cost to selling price">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...axis}>{t === 0 ? '0' : `${t / 1000}k`}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const cx = L + slot * (i + 0.5)
        const top = y(d.start + d.value)
        const h = Math.max(2, y(d.start) - top)
        const ly = H - 14 - (d.labelLines.length - 1) * 10
        return (
          <g key={d.label}>
            <rect x={cx - bw / 2} y={top} width={bw} height={h} rx="4" fill={d.tone} />
            <text x={cx} y={top - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>{d.valueLabel}</text>
            {d.labelLines.map((ln, k) => (
              <text key={k} x={cx} y={ly + k * 10} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="rgba(24,38,28,.65)">{ln}</text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function BreakEvenChart({ price = 22500, variable = 13647, fixed = 147000, maxBars = 40, breakEven = 17 }) {
  const W = 340, H = 236, L = 42, R = 10, T = 20, B = 40
  const pw = W - L - R, ph = H - T - B
  const maxY = 900000
  const x = (b) => L + (b / maxBars) * pw
  const y = (v) => T + ph - (v / maxY) * ph
  const ticks = [0, 200000, 400000, 600000, 800000]
  const beBars = fixed / (price - variable)
  const beX = x(beBars), beY = y(price * beBars)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Break-even chart: revenue and total cost versus bars sold per month">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...axis}>{t === 0 ? '0' : `${t / 1000}k`}</text>
        </g>
      ))}
      <text x={L} y={11} fontSize="9.5" fill="rgba(24,38,28,.55)">Rp thousand</text>
      {[0, 10, 20, 30, 40].map((b) => (
        <text key={b} x={x(b)} y={H - 18} textAnchor="middle" {...axis}>{b}</text>
      ))}
      <text x={L + pw / 2} y={H - 4} textAnchor="middle" fontSize="9.5" fill="rgba(24,38,28,.55)">Bars sold per month</text>
      <line x1={x(0)} y1={y(0)} x2={x(maxBars)} y2={y(price * maxBars)} stroke={SKIN} strokeWidth="2.5" strokeLinecap="round" />
      <line x1={x(0)} y1={y(fixed)} x2={x(maxBars)} y2={y(fixed + variable * maxBars)} stroke="#C9A63B" strokeWidth="2.5" strokeLinecap="round" />
      <line x1={beX} y1={y(0)} x2={beX} y2={beY} stroke={INK} strokeDasharray="4 4" strokeWidth="1.2" />
      <circle cx={beX} cy={beY} r="4.5" fill={INK} stroke="#F2F6EA" strokeWidth="1.5" />
      <text x={beX - 8} y={beY - 14} textAnchor="end" fontSize="10" fontWeight="700" fill={INK}>Break-even</text>
      <text x={beX - 8} y={beY - 3} textAnchor="end" fontSize="10" fontWeight="600" fill={INK}>≈ {breakEven} bars</text>
    </svg>
  )
}

export function MonthlyProjectionChart({ data, max = 900000, ticks = [0, 300000, 600000, 900000] }) {
  const W = 340, H = 220, L = 46, R = 8, T = 24, B = 40
  const pw = W - L - R, ph = H - T - B
  const y = (v) => T + ph - (v / max) * ph
  const slot = pw / data.length
  const bw = 38
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bar chart of monthly projection at 40 bars per month">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...axis}>{t === 0 ? '0' : `${t / 1000}k`}</text>
        </g>
      ))}
      {data.map((d, i) => {
        const cx = L + slot * (i + 0.5)
        const top = y(d.value)
        const h = Math.max(2, y(0) - top)
        const ly = H - 12 - (d.labelLines.length - 1) * 10
        return (
          <g key={d.label}>
            <rect x={cx - bw / 2} y={top} width={bw} height={h} rx="4" fill={d.tone} />
            <text x={cx} y={top - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>{d.display}</text>
            {d.labelLines.map((ln, k) => (
              <text key={k} x={cx} y={ly + k * 10} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="rgba(24,38,28,.65)">{ln}</text>
            ))}
          </g>
        )
      })}
    </svg>
  )
}

export function PriceVolumeChart({ data, max = 35000, ticks = [0, 10000, 20000, 30000] }) {
  const W = 340, H = 220, L = 46, R = 8, T = 28, B = 44
  const pw = W - L - R, ph = H - T - B
  const y = (v) => T + ph - (v / max) * ph
  const slot = pw / data.length
  const bw = 38
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Bar chart of selling price versus production volume">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={GRID} />
          <text x={L - 6} y={y(t) + 3.5} textAnchor="end" {...axis}>{t === 0 ? '0' : `${t / 1000}k`}</text>
        </g>
      ))}
      <text x={L} y={12} fontSize="9.5" fill="rgba(24,38,28,.55)">Selling price (Rp)</text>
      {data.map((d, i) => {
        const cx = L + slot * (i + 0.5)
        const top = y(d.price)
        const h = Math.max(2, y(0) - top)
        return (
          <g key={d.bars}>
            <rect x={cx - bw / 2} y={top} width={bw} height={h} rx="4" fill={d.tone} />
            <text x={cx} y={top - 6} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK}>{d.display}</text>
            <text x={cx} y={H - 24} textAnchor="middle" fontSize="11" fontWeight="600" fill={INK}>{d.bars}</text>
          </g>
        )
      })}
      <text x={L + pw / 2} y={H - 5} textAnchor="middle" fontSize="9.5" fill="rgba(24,38,28,.55)">Bars produced per month</text>
    </svg>
  )
}
