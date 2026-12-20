import { ArrowLeft, Check } from 'lucide-react'
import MaskLines from '@/components/MaskLines'
import { BreakEvenChart, DonutChart, MonthlyProjectionChart, PriceVolumeChart, PriceWaterfallChart } from '@/components/rab-charts'
import {
  basisNote,
  basisRows,
  costBreakdown,
  fixedRows,
  kpis,
  monthlyProjection,
  perBarRows,
  priceBridge,
  priceByVolume,
  prototypeRows,
  rabIntro,
  summaryText,
  urgency,
} from '@/data/rab'
import { navigate } from '@/lib/router'

function BackToHome() {
  return (
    <button onClick={() => navigate('/')}
      className="inline-flex items-center gap-2 text-sm font-medium text-skin/80 transition-opacity hover:opacity-70">
      <ArrowLeft className="size-4" /> Back to home
    </button>
  )
}

function SectionTitle({ n, children }) {
  return (
    <h2 className="flex items-baseline gap-2.5 font-display text-2xl font-bold leading-tight sm:text-3xl">
      <span className="text-base font-semibold text-skin/50 sm:text-lg">{n}</span>
      {children}
    </h2>
  )
}

function SubRow({ label, value, total }) {
  return (
    <div className={`flex items-center justify-between gap-3 px-5 py-3 text-sm font-semibold ${total ? 'bg-flesh/60' : 'bg-paper/70'}`}>
      <span>{label}</span>
      <span className="shrink-0 tabular-nums">{value}</span>
    </div>
  )
}

function TwoColTable({ rows, head }) {
  return (
    <div>
      <div className="hidden items-center justify-between border-b border-mist bg-skin px-5 py-2.5 text-xs font-semibold text-paper sm:flex">
        <span>{head[0]}</span>
        <span>{head[1]}</span>
      </div>
      <div className="divide-y divide-mist">
        {rows.map((r) => (r.sub || r.total ? (
          <SubRow key={r.item} label={r.item} value={r.cost} total={r.total} />
        ) : (
          <div key={r.item} className="flex items-baseline justify-between gap-4 px-5 py-3 text-sm">
            <span className="text-ink/85">{r.item}</span>
            <span className="shrink-0 font-medium tabular-nums">{r.cost}</span>
          </div>
        )))}
      </div>
    </div>
  )
}

function PrototypeTable() {
  return (
    <div>
      <div className="hidden grid-cols-[1fr_4.5rem_6.5rem_5.5rem] gap-3 border-b border-mist bg-skin px-5 py-2.5 text-xs font-semibold text-paper sm:grid">
        <span>Item</span>
        <span>Quantity</span>
        <span className="text-right">Unit price</span>
        <span className="text-right">Cost</span>
      </div>
      <div className="divide-y divide-mist">
        {prototypeRows.map((r) => (r.sub || r.total ? (
          <SubRow key={r.item} label={r.item} value={r.cost} total={r.total} />
        ) : (
          <div key={r.item} className="px-5 py-3 sm:grid sm:grid-cols-[1fr_4.5rem_6.5rem_5.5rem] sm:items-center sm:gap-3">
            <div className="flex items-baseline justify-between gap-3 sm:block">
              <span className="text-sm font-medium">{r.item}</span>
              <span className="shrink-0 text-sm font-semibold tabular-nums sm:hidden">{r.cost}</span>
            </div>
            <p className="mt-0.5 text-xs text-ink/55 sm:hidden">{r.qty} × {r.unit}</p>
            <span className="hidden text-xs text-ink/70 sm:block">{r.qty}</span>
            <span className="hidden text-right text-xs text-ink/70 sm:block">{r.unit}</span>
            <span className="hidden text-right text-sm font-medium tabular-nums sm:block">{r.cost}</span>
          </div>
        )))}
      </div>
    </div>
  )
}

function BasisTable() {
  return (
    <div className="mt-5 overflow-hidden rounded-3xl bg-white ring-1 ring-mist">
      <div className="hidden grid-cols-[1.15fr_1fr] gap-3 border-b border-mist bg-skin px-5 py-2.5 text-xs font-semibold text-paper sm:grid">
        <span>Input</span>
        <span>Source</span>
      </div>
      <div className="divide-y divide-mist">
        {basisRows.map((r) => (
          <div key={r.input} className="px-5 py-3 sm:grid sm:grid-cols-[1.15fr_1fr] sm:gap-3">
            <p className="text-sm font-medium">{r.input}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-ink/60 sm:mt-0 sm:text-sm sm:text-ink/70">{r.source}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function BudgetPlan() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <BackToHome />

      <header className="mt-8">
        <p className="text-sm font-medium text-skin/80">Cost estimate (RAB) &amp; product urgency</p>
        <MaskLines as="h1" onScroll={false} lines={['Budget plan', '(RAB).']}
          className="mt-2 font-display text-4xl font-bold leading-tight sm:text-5xl" />
        <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg">
          Natural antiseptic soap based on avocado seed extract against <i>Staphylococcus aureus</i>.
        </p>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-x-4 gap-y-7 rounded-3xl bg-skin p-5 text-paper sm:p-6">
        {kpis.map((k) => (
          <div key={k.label}>
            <p className="font-display text-xl font-bold leading-none text-flesh sm:text-3xl">{k.value}</p>
            <p className="mt-2 text-xs leading-snug text-paper/75 sm:text-sm">{k.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <SectionTitle n="1">Cost estimate (RAB)</SectionTitle>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/75 sm:text-base">{rabIntro}</p>

        <div className="mt-5 space-y-4">
          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-mist">
            <div className="px-5 pb-2 pt-5">
              <h3 className="font-display text-lg font-bold leading-snug">Table 1. Prototype batch (3 bars)</h3>
            </div>
            <PrototypeTable />
          </div>
          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-mist">
            <div className="px-5 pb-2 pt-5">
              <h3 className="font-display text-lg font-bold leading-snug">Table 2. Cost and price per bar</h3>
              <p className="mt-1 text-xs text-ink/55">Projection at 40 bars per month</p>
            </div>
            <TwoColTable rows={perBarRows} head={['Component', 'Cost per bar']} />
          </div>
          <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-mist">
            <div className="px-5 pb-2 pt-5">
              <h3 className="font-display text-lg font-bold leading-snug">Table 3. Fixed costs per month</h3>
            </div>
            <TwoColTable rows={fixedRows} head={['Item', 'Cost']} />
          </div>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle n="2">Visual summary</SectionTitle>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-5 ring-1 ring-mist">
            <h3 className="font-display text-lg font-bold leading-snug">Production cost per bar</h3>
            <div className="mt-3"><DonutChart data={costBreakdown} /></div>
          </div>
          <div className="rounded-3xl bg-white p-5 ring-1 ring-mist">
            <h3 className="font-display text-lg font-bold leading-snug">From cost to selling price</h3>
            <div className="mt-3"><PriceWaterfallChart data={priceBridge} /></div>
          </div>
          <div className="rounded-3xl bg-white p-5 ring-1 ring-mist md:col-span-2">
            <h3 className="font-display text-lg font-bold leading-snug">Break-even analysis</h3>
            <div className="mt-3"><BreakEvenChart /></div>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-ink/65">
              <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded bg-skin" /> Revenue</span>
              <span className="flex items-center gap-2"><span className="h-0.5 w-4 rounded bg-[#C9A63B]" /> Total cost</span>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-5 ring-1 ring-mist md:col-span-2">
            <h3 className="font-display text-lg font-bold leading-snug">Monthly projection (40 bars)</h3>
            <div className="mt-3"><MonthlyProjectionChart data={monthlyProjection} /></div>
          </div>
        </div>
        <p className="mt-5 text-sm leading-relaxed text-ink/75 sm:text-base">{summaryText}</p>
        <div className="mt-4 rounded-3xl bg-white p-5 ring-1 ring-mist">
          <h3 className="font-display text-lg font-bold leading-snug">Price vs production volume</h3>
          <div className="mt-3"><PriceVolumeChart data={priceByVolume} /></div>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle n="3">Urgency of the product</SectionTitle>
        <div className="mt-5 space-y-3">
          {urgency.map((u) => (
            <article key={u.title} className="rounded-2xl bg-white p-5 ring-1 ring-mist">
              <h3 className="flex items-start gap-2.5 font-display text-lg font-bold leading-snug">
                <Check className="mt-0.5 size-5 shrink-0 text-skin" strokeWidth={2.5} />
                <span>{u.title}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{u.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle n="4">Basis of estimate</SectionTitle>
        <BasisTable />
        <p className="mt-3 text-xs leading-relaxed text-ink/55">{basisNote}</p>
      </section>

      <div className="mt-12">
        <BackToHome />
      </div>
    </main>
  )
}
