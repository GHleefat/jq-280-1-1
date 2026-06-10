import { useCallback } from 'react'

interface SliderControlProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (value: number) => void
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}: SliderControlProps) {
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(Number(e.target.value))
    },
    [onChange],
  )

  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <label className="text-xs font-medium text-gray-300 tracking-wider uppercase">
          {label}
        </label>
        <span className="text-sm font-mono text-cyan-400">
          {value}
          {unit}
        </span>
      </div>
      <div className="relative">
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-gradient-to-r from-cyan-500 to-orange-400"
          style={{ width: `${percentage}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={handleChange}
          className="relative z-10 w-full h-1 bg-gray-700 rounded-full appearance-none cursor-pointer
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-4
            [&::-webkit-slider-thumb]:h-4
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-cyan-400
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-gray-900
            [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(0,240,255,0.5)]
            [&::-webkit-slider-thumb]:cursor-pointer
            [&::-webkit-slider-thumb]:transition-transform
            [&::-webkit-slider-thumb]:hover:scale-125
            [&::-moz-range-thumb]:w-4
            [&::-moz-range-thumb]:h-4
            [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:bg-cyan-400
            [&::-moz-range-thumb]:border-2
            [&::-moz-range-thumb]:border-gray-900
            [&::-moz-range-thumb]:cursor-pointer"
        />
      </div>
    </div>
  )
}
