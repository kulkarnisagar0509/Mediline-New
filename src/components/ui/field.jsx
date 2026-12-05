import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cn } from '@/lib/utils'

function Label({ className, ...props }) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        'text-sm font-semibold text-heading select-none peer-disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    data-slot="input"
    className={cn(
      'flex h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[15px] text-heading',
      'placeholder:text-ink-muted/80 transition-colors duration-150',
      'hover:border-[#c8d8e6] focus:border-med-blue focus:outline-none focus:ring-[3px] focus:ring-med-blue/15',
      'aria-invalid:border-red-400 aria-invalid:ring-red-400/15',
      'disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
))
Input.displayName = 'Input'

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    data-slot="textarea"
    className={cn(
      'flex min-h-24 w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[15px] text-heading',
      'placeholder:text-ink-muted/80 transition-colors duration-150',
      'hover:border-[#c8d8e6] focus:border-med-blue focus:outline-none focus:ring-[3px] focus:ring-med-blue/15',
      'aria-invalid:border-red-400 aria-invalid:ring-red-400/15',
      'disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export { Label, Input, Textarea }