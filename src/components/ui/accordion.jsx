import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export const Accordion = AccordionPrimitive.Root

export const AccordionItem = ({ className, ...props }) => (
  <AccordionPrimitive.Item className={cn('border-b border-mist last:border-b-0', className)} {...props} />
)

export const AccordionTrigger = ({ className, children, ...props }) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      className={cn(
        'group flex flex-1 items-center justify-between py-4 text-left font-display text-lg font-medium',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="size-5 shrink-0 text-skin transition-transform duration-300 group-data-[state=open]:rotate-180" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
)

export const AccordionContent = ({ className, children, ...props }) => (
  <AccordionPrimitive.Content className="acc-content" {...props}>
    <div className={cn('pb-4 leading-relaxed text-ink/80', className)}>{children}</div>
  </AccordionPrimitive.Content>
)
