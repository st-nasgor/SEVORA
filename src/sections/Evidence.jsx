import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MaskLines from '@/components/MaskLines'
import Skew from '@/components/Skew'
import { BarChart, DoseChart, PhysChart } from '@/components/charts'
import { results, physical } from '@/data/content'
import { fmt, linreg } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

const dose = [
  { x: 0, y: results[1].zone },
  { x: 2.5, y: results[2].zone },
  { x: 5, y: results[3].zone },
  { x: 7.5, y: results[4].zone },
]
const reg = linreg(dose)
const pctOfCommercial = Math.round((results[4].zone / results[5].zone) * 100)

function Card({ title, takeaway, children }) {
  return (
    <Skew max={1.8}>
      <div className="rounded-3xl bg-white p-5 ring-1 ring-mist">
        <h3 className="font-display text-xl font-bold leading-snug">{title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{takeaway}</p>
        <div className="mt-4">{children}</div>
      </div>
    </Skew>
  )
}

export default function Evidence() {
  const [active, setActive] = useState(4)
  const root = useRef(null)
  const detail = useRef(null)
  const r = results[active]

  useGSAP(
    () => {
      gsap.from('[data-sw]', {
        scale: 0, duration: 0.8, stagger: 0.12, ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '[data-sw]', start: 'top 85%', once: true },
      })
    },
    { scope: root }
  )

  useGSAP(
    () => {
      gsap.fromTo(detail.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' })
    },
    { scope: root, dependencies: [active] }
  )

  return (
    <section id="bukti" ref={root} className="mx-auto max-w-3xl space-y-5 px-6 pb-20 pt-6">
      <MaskLines lines={['What the lab', 'found.']} className="font-display text-4xl font-bold leading-tight" />
      <p className="max-w-md text-ink/75">Each treatment was tested three times. Tap a bar in the chart to see the full numbers.</p>

      <Card
        title="More extract, larger inhibition zone"
        takeaway={`Formulation F3 reaches 18.53 mm, about ${pctOfCommercial}% of the commercial soap (21.80 mm). Small dots mark the three replicates; vertical lines show standard deviation.`}
      >
        <BarChart data={results} active={active} onSelect={setActive} />
        <p className="mt-1 text-xs text-ink/55">Dashed lines mark the category thresholds at 10, 15, and 20 mm (Greenwood, 1995).</p>

        <div ref={detail} className="mt-4 rounded-2xl bg-paper p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-xl font-bold">{r.id} <span className="text-base font-medium text-ink/70">{r.name}</span></p>
              <p className="text-xs text-ink/55">{r.note}</p>
            </div>
            <span className="rounded-full bg-flesh px-3 py-1 text-xs font-semibold text-skin">{r.category}</span>
          </div>
          <p className="mt-3 text-sm">
            Replicates: <b>{r.reps.map((v) => fmt(v)).join(', ')}</b> mm. Mean <b>{fmt(r.zone)} ± {fmt(r.sd)}</b> mm.
          </p>
          {r.phys && (
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-mist pt-3 text-sm">
              <div><dt className="text-xs text-ink/55">pH</dt><dd className="font-medium">{r.phys.ph}</dd></div>
              <div><dt className="text-xs text-ink/55">Foam stability (%)</dt><dd className="font-medium">{r.phys.foam}</dd></div>
              <div><dt className="text-xs text-ink/55">Scent</dt><dd className="font-medium">{r.phys.aroma}</dd></div>
              <div><dt className="text-xs text-ink/55">Texture</dt><dd className="font-medium">{r.phys.texture}</dd></div>
            </dl>
          )}
        </div>
      </Card>

      <Card
        title="The trend is nearly linear"
        takeaway={`Across the four concentrations tested, each 1% of added extract increases the inhibition zone by about ${fmt(reg.slope)} mm (R² = ${fmt(reg.r2, 3)}). The dashed line marks the commercial soap.`}
      >
        <DoseChart points={dose} refLine={results[5].zone} refLabel="Commercial soap 21.80" />
      </Card>

      <Card
        title="More extract, darker color"
        takeaway="Oxidized phenolic pigments and tannins give the soap its brown color."
      >
        <div className="grid grid-cols-4 gap-2">
          {physical.map((p) => (
            <div key={p.id} data-sw className="flex flex-col items-center text-center">
              <span className="aspect-square w-full max-w-16 rounded-full ring-1 ring-black/10" style={{ background: p.color }} />
              <span className="mt-2 font-display font-bold">{p.id}</span>
              <span className="text-[0.7rem] leading-tight text-ink/60">{p.colorName}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2">
        <Card title="pH stays within the SNI range" takeaway="Every formulation falls between 8.0 and 11.0. pH drops slightly as extract increases.">
          <PhysChart
            data={physical.map((p) => ({ id: p.id, v: p.ph, sd: p.phSd }))}
            yMin={7} yMax={12} ticks={[7, 8, 9, 10, 11, 12]} band={[8, 11]} refLabel="SNI range 8.0 to 11.0"
          />
        </Card>
        <Card title="Foam drops, stays above the limit" takeaway="From 84.5% to 76.0%, still well above the 60% minimum.">
          <PhysChart
            data={physical.map((p) => ({ id: p.id, v: p.foam, sd: p.foamSd }))}
            yMin={50} yMax={100} ticks={[50, 60, 70, 80, 90, 100]} line={60} refLabel="SNI minimum 60%" decimals={1}
          />
        </Card>
      </div>
    </section>
  )
}
