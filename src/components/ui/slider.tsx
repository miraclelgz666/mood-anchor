import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SliderProps {
  min?: number
  max?: number
  step?: number
  value?: number
  onChange?: (value: number) => void
  className?: string
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ min = 1, max = 10, step = 1, value, onChange, className }, ref) => {
    return (
      <div className={cn('flex items-center gap-4', className)}>
        <span className="text-sm text-warm-500 w-4">{min}</span>
        <input
          ref={ref}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange?.(Number(e.target.value))}
          className="flex-1 h-2 bg-warm-100 rounded-full appearance-none cursor-pointer accent-sage-400"
        />
        <span className="text-sm text-warm-500 w-4 text-right">{max}</span>
        <span className="text-lg font-semibold w-6 text-center text-warm-800">{value}</span>
      </div>
    )
  }
)
Slider.displayName = 'Slider'

export { Slider }
