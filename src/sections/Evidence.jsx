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
      <MaskLines lines={['Buktinya', 'di laboratorium.']} className="font-display text-4xl font-bold leading-tight" />
      <p className="max-w-md text-ink/75">Setiap perlakuan diuji tiga kali. Ketuk batang pada diagram untuk melihat angka lengkapnya.</p>

      <Card
        title="Makin banyak ekstrak, makin besar zona hambat"
        takeaway={`Formulasi F3 mencapai 18,53 mm, sekitar ${pctOfCommercial}% dari sabun komersial (21,80 mm). Titik kecil adalah tiga ulangan, garis vertikal adalah simpangan baku.`}
      >
        <BarChart data={results} active={active} onSelect={setActive} />
        <p className="mt-1 text-xs text-ink/55">Garis putus-putus: batas kategori 10, 15, dan 20 mm (Greenwood, 1995).</p>

        <div ref={detail} className="mt-4 rounded-2xl bg-paper p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-xl font-bold">{r.id} <span className="text-base font-medium text-ink/70">{r.name}</span></p>
              <p className="text-xs text-ink/55">{r.note}</p>
            </div>
            <span className="rounded-full bg-flesh px-3 py-1 text-xs font-semibold text-skin">{r.category}</span>
          </div>
          <p className="mt-3 text-sm">
            Ulangan: <b>{r.reps.map((v) => fmt(v)).join(', ')}</b> mm. Rata-rata <b>{fmt(r.zone)} ± {fmt(r.sd)}</b> mm.
          </p>
          {r.phys && (
            <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-mist pt-3 text-sm">
              <div><dt className="text-xs text-ink/55">pH</dt><dd className="font-medium">{r.phys.ph}</dd></div>
              <div><dt className="text-xs text-ink/55">Stabilitas busa (%)</dt><dd className="font-medium">{r.phys.foam}</dd></div>
              <div><dt className="text-xs text-ink/55">Aroma</dt><dd className="font-medium">{r.phys.aroma}</dd></div>
              <div><dt className="text-xs text-ink/55">Tekstur</dt><dd className="font-medium">{r.phys.texture}</dd></div>
            </dl>
          )}
        </div>
      </Card>

      <Card
        title="Hubungannya hampir lurus"
        takeaway={`Pada empat kadar yang diuji, setiap tambahan 1% ekstrak menambah zona hambat sekitar ${fmt(reg.slope)} mm (R² = ${fmt(reg.r2, 3)}). Garis putus-putus menunjukkan sabun komersial.`}
      >
        <DoseChart points={dose} refLine={results[5].zone} refLabel="Sabun komersial 21,80" />
      </Card>

      <Card
        title="Makin banyak ekstrak, makin gelap warnanya"
        takeaway="Pigmen fenolik dan tanin teroksidasi memberi warna cokelat pada sabun."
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
        <Card title="pH tetap di rentang SNI" takeaway="Semua formulasi berada dalam 8,0 sampai 11,0. pH turun sedikit seiring penambahan ekstrak.">
          <PhysChart
            data={physical.map((p) => ({ id: p.id, v: p.ph, sd: p.phSd }))}
            yMin={7} yMax={12} ticks={[7, 8, 9, 10, 11, 12]} band={[8, 11]} refLabel="Rentang SNI 8,0 sampai 11,0"
          />
        </Card>
        <Card title="Busa menurun, tetap aman" takeaway="Dari 84,5% ke 76,0%, masih jauh di atas batas minimum 60%.">
          <PhysChart
            data={physical.map((p) => ({ id: p.id, v: p.foam, sd: p.foamSd }))}
            yMin={50} yMax={100} ticks={[50, 60, 70, 80, 90, 100]} line={60} refLabel="Minimum SNI 60%" decimals={1}
          />
        </Card>
      </div>
    </section>
  )
}
