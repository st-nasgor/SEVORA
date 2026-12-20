import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import MaskLines from '@/components/MaskLines'
import { mechanisms } from '@/data/content'

export default function Mechanism() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-20">
      <MaskLines lines={['How does the extract', 'fight bacteria?']} className="font-display text-4xl font-bold leading-tight" />
      <Accordion type="single" collapsible defaultValue="Flavonoid" className="mt-6">
        {mechanisms.map((m) => (
          <AccordionItem key={m.title} value={m.title}>
            <AccordionTrigger>{m.title}</AccordionTrigger>
            <AccordionContent>{m.text}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
