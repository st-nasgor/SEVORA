import { ArrowLeft } from 'lucide-react'
import MaskLines from '@/components/MaskLines'
import { navigate } from '@/lib/router'

export default function PriceDetails() {
  return (
    <main className="mx-auto max-w-3xl px-6 pb-20 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <button onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-sm font-medium text-skin/80 transition-opacity hover:opacity-70">
        <ArrowLeft className="size-4" /> Back to home
      </button>

      <MaskLines as="h1" onScroll={false} lines={['Budget plan', '(RAB).']}
        className="mt-10 font-display text-4xl font-bold leading-tight sm:text-5xl" />
      <p className="mt-4 max-w-md text-lg leading-relaxed text-ink/75">
        The full budget breakdown for this project goes here.
      </p>

      {/* Isi detail RAB di bawah ini */}
      <section className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-mist">
        <h2 className="font-display text-2xl font-bold">Budget details</h2>
        <p className="mt-2 leading-relaxed text-ink/70">Coming soon.</p>
      </section>
    </main>
  )
}
