import MaskLines from '@/components/MaskLines'
import { navigate } from '@/lib/router'

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 text-paper">
      <div className="mx-auto max-w-3xl">
        <MaskLines lines={['Curious what', 'it costs?']} className="font-display text-5xl font-bold leading-tight" />
        <p className="mt-4 max-w-sm text-paper/70">See the full budget breakdown (RAB) for this project.</p>
        <button onClick={() => navigate('/price-details')}
          className="mt-8 inline-flex rounded-full bg-flesh px-7 py-4 font-semibold text-skin transition-transform active:scale-95">
          View the budget plan
        </button>
        <p className="mt-14 max-w-md text-sm leading-relaxed text-paper/60">
          SMAN 1 Surabaya, 2026.
        </p>
      </div>
    </footer>
  )
}
