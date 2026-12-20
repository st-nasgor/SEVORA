import MaskLines from '@/components/MaskLines'
import { navigate, useRoute } from '@/lib/router'

export default function Footer() {
  const onBudgetPlan = useRoute() === '/budget-plan'
  return (
    <footer className={`bg-ink px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-paper ${onBudgetPlan ? 'pt-12' : 'pt-16'}`}>
      <div className="mx-auto max-w-3xl">
        {!onBudgetPlan && (
          <>
            <MaskLines lines={['Curious what', 'it costs?']} className="font-display text-5xl font-bold leading-tight" />
            <p className="mt-4 max-w-sm text-paper/70">See the full budget breakdown (RAB) for this project.</p>
            <button onClick={() => navigate('/budget-plan')}
              className="mt-8 inline-flex rounded-full bg-flesh px-7 py-4 font-semibold text-skin transition-transform active:scale-95">
              View the budget plan
            </button>
          </>
        )}
        <p className={`max-w-md text-sm leading-relaxed text-paper/60 ${onBudgetPlan ? '' : 'mt-14'}`}>
          SMAN 1 Surabaya, 2026.
        </p>
      </div>
    </footer>
  )
}
