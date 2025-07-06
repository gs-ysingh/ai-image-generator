import React from 'react'
import clsx from 'clsx'

interface SliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  min: number
  max: number
  step?: number
  description?: string
  className?: string
}

const Slider: React.FC<SliderProps> = ({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  description,
  className,
}) => {
  return (
    <div className={clsx('space-y-2', className)}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-300">{label}</label>
        <span className="text-sm text-purple-400 font-mono">{value}</span>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer 
                     [&::-webkit-slider-thumb]:appearance-none 
                     [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 
                     [&::-webkit-slider-thumb]:rounded-full 
                     [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-blue-500
                     [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-gray-800
                     [&::-webkit-slider-thumb]:shadow-lg
                     [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 
                     [&::-moz-range-thumb]:rounded-full 
                     [&::-moz-range-thumb]:bg-gradient-to-r [&::-moz-range-thumb]:from-purple-500 [&::-moz-range-thumb]:to-blue-500
                     [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-gray-800"
        />
      </div>
      
      {description && (
        <p className="text-xs text-gray-400">{description}</p>
      )}
    </div>
  )
}

export default Slider
