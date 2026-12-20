import ScrollVelocity from '@/components/react-bits/ScrollVelocity'

export default function Strip() {
  return (
    <section className="overflow-hidden py-12" aria-hidden="true">
      <div className="-rotate-2 bg-skin py-4 text-paper">
        <ScrollVelocity speed={55} items={['From waste to antiseptic', 'Tested on S. aureus', 'Cold process']}
          itemClassName="font-display text-3xl font-bold" />
      </div>
      <div className="-mt-1 rotate-1 bg-flesh py-3">
        <ScrollVelocity reverse speed={45} items={['Avocado seeds', 'Flavonoids', 'Tannins', 'Saponins']}
          itemClassName="outline-text font-display text-4xl font-bold" />
      </div>
    </section>
  )
}
