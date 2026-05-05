import * as React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive'
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
        {
          'border-transparent bg-sage-300/40 text-sage-800 hover:bg-sage-300/60': variant === 'default',
          'border-transparent bg-warm-100 text-warm-700 hover:bg-warm-200': variant === 'secondary',
          'border-transparent bg-coral-100 text-coral-700 hover:bg-coral-200': variant === 'destructive',
          'border-warm-200 text-warm-700 bg-white/60': variant === 'outline',
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
