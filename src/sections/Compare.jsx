import { Check, Minus } from 'lucide-react'
import MaskLines from '@/components/MaskLines'
import Skew from '@/components/Skew'
import SpotlightCard from '@/components/react-bits/SpotlightCard'
import { compare } from '@/data/content'

function Item({ icon: Icon, text, light }) {
  return (
    <li className="flex gap-3 leading-snug">
      <Icon className={`mt-0.5 size-5 shrink-0 ${light ? 'text-flesh' : 'text-ink/40'}`} />
      <span>{text}</span>
    </li>
  )
}

export default function Compare() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <MaskLines lines={['Antiseptik alami,', 'tanpa bahan sintetis.']} className="font-display text-4xl font-bold leading-tight" />
      <Skew max={2} className="mt-8 grid gap-4 sm:grid-cols-2">
        <SpotlightCard className="p-6">
          <h3 className="font-display text-xl font-medium">Sabun antiseptik sintetis</h3>
          <ul className="mt-4 space-y-3 text-[0.95rem] text-ink/80">
            {compare.synthetic.map((t) => <Item key={t} icon={Minus} text={t} />)}
          </ul>
        </SpotlightCard>
        <div className="rounded-2xl bg-skin p-6 text-paper">
          <h3 className="font-display text-xl font-medium text-flesh">Sabun ekstrak biji alpukat</h3>
          <ul className="mt-4 space-y-3 text-[0.95rem]">
            {compare.avocado.map((t) => <Item key={t} icon={Check} text={t} light />)}
          </ul>
        </div>
      </Skew>
      <p className="mt-4 text-xs leading-relaxed text-ink/55">
        Keamanan jangka panjang pada kulit manusia belum diuji dan menjadi bagian dari penelitian lanjutan.
      </p>
    </section>
  )
}
