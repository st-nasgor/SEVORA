import CountUp from '@/components/react-bits/CountUp'
import MaskLines from '@/components/MaskLines'
import Skew from '@/components/Skew'
import { stats } from '@/data/content'

export default function Stats() {
  return (
    <section className="bg-skin px-6 py-16 text-paper">
      <div className="mx-auto max-w-3xl">
        <MaskLines lines={['The results', 'in numbers.']} className="font-display text-4xl font-bold leading-tight" />
        <Skew max={2} className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10">
          {stats.map((s) => (
            <div key={s.label}>
              <CountUp to={s.to} decimals={s.decimals} suffix={s.suffix} className="font-display text-[2.6rem] font-bold leading-none text-flesh" />
              <p className="mt-3 text-sm leading-snug text-paper/75">{s.label}</p>
            </div>
          ))}
        </Skew>
      </div>
    </section>
  )
}
