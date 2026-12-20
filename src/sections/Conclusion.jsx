import { Check, ArrowRight } from 'lucide-react'
import MaskLines from '@/components/MaskLines'
import { conclusions, recommendations } from '@/data/content'

export default function Conclusion() {
  return (
    <section className="bg-skin px-6 py-16 text-paper">
      <div className="mx-auto max-w-3xl">
        <MaskLines lines={['Singkatnya.']} className="font-display text-4xl font-bold" />
        <ul className="mt-6 space-y-4">
          {conclusions.map((t) => (
            <li key={t} className="flex gap-3 text-lg leading-snug">
              <Check className="mt-1 size-5 shrink-0 text-flesh" />
              {t}
            </li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-2xl font-medium text-flesh">Langkah berikutnya</h3>
        <ul className="mt-4 space-y-3 text-paper/80">
          {recommendations.map((t) => (
            <li key={t} className="flex gap-3 leading-snug">
              <ArrowRight className="mt-0.5 size-5 shrink-0 text-flesh/80" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
