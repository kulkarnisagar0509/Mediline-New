import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border text-xs font-semibold whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-[#d5e6f5] bg-[#eaf3fb] text-med-blue',
        green: 'border-[#dcf3c8] bg-[#f2fbe6] text-med-green-dark',
        ink: 'border-ink/15 bg-ink/5 text-ink',
        glass: 'border-white/25 bg-white/12 text-white backdrop-blur-sm',
        outline: 'border-line bg-white text-body',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

function Badge({ className, variant, ...props }) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }