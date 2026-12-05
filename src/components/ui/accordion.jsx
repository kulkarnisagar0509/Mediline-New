import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { ChevronDownIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

function Accordion({ className, ...props }) {
  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn('space-y-3', className)}
      {...props}
    />
  )
}

function AccordionItem({ className, ...props }) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'group rounded-2xl border border-line bg-white transition-all duration-500 ease-out',
        'data-[state=open]:border-med-blue/20 data-[state=open]:shadow-[0_4px_24px_rgba(0,104,181,0.08)]',
        'hover:border-[#c8d8e6]',
        className,
      )}
      {...props}
    />
  )
}

function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Trigger
      data-slot="accordion-trigger"
      className={cn(
        'flex w-full items-center justify-between gap-4 px-6 py-5 text-left',
        'font-display text-[17px] font-semibold text-heading transition-colors duration-300',
        'group-data-[state=open]:text-med-blue',
        'hover:text-med-blue',
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon className="size-5 shrink-0 text-ink-muted transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-med-blue" />
    </AccordionPrimitive.Trigger>
  )
}

function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up"
      {...props}
    >
      <div className={cn('px-6 pb-5 text-[15px] leading-relaxed text-body', className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }