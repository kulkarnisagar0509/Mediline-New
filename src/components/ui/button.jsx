import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Mediline button. Shape lock: pill. Tactile :active push is applied globally
 * via a utility class below (scale on press), per design spec.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-med-blue text-white shadow-[0_1px_2px_rgba(0,104,181,0.25),0_6px_20px_rgba(0,104,181,0.18)] hover:bg-med-blue-dark hover:shadow-[0_2px_4px_rgba(0,104,181,0.3),0_10px_28px_rgba(0,104,181,0.25)] active:translate-y-[1px]',
        accent:
          'bg-med-green text-ink shadow-[0_1px_2px_rgba(77,170,26,0.3),0_6px_20px_rgba(77,170,26,0.2)] hover:bg-[#5fbf23] active:translate-y-[1px]',
        dark: 'bg-ink text-white hover:bg-[#16232f] active:translate-y-[1px]',
        outline:
          'border border-line bg-white text-heading hover:border-med-blue hover:text-med-blue hover:bg-[#f4f9fd]',
        'glass-light':
          'border border-white/30 bg-white/12 text-white backdrop-blur-md hover:bg-white/22',
        ghost: 'text-med-blue hover:bg-[#eaf3fb]',
        link: 'text-med-blue underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5',
        sm: 'h-8 px-3.5 text-xs',
        lg: 'h-12 px-7 text-[15px]',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({ className, variant = 'default', size = 'default', asChild = false, ...props }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }