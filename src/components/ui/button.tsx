import * as React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary'
  size?: 'default' | 'sm' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
          {
            'bg-sage-400 text-white shadow-glow hover:bg-sage-500 hover:shadow-soft': variant === 'default',
            'bg-warm-100 text-warm-800 hover:bg-warm-200': variant === 'secondary',
            'border border-warm-200 bg-white/80 text-warm-800 hover:bg-warm-50 hover:border-warm-300 hover:shadow-soft': variant === 'outline',
            'hover:bg-warm-100 text-warm-700': variant === 'ghost',
            'h-11 px-5 py-2.5 text-sm': size === 'default',
            'h-9 rounded-lg px-3 text-xs': size === 'sm',
            'h-12 rounded-xl px-8 text-base': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
