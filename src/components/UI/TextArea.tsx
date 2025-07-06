import React from 'react'
import clsx from 'clsx'

interface TextAreaProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  className?: string
  disabled?: boolean
}

const TextArea: React.FC<TextAreaProps> = ({
  value,
  onChange,
  placeholder,
  rows = 3,
  className,
  disabled = false,
}) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      disabled={disabled}
      className={clsx(
        `w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg 
         text-white placeholder-gray-400 resize-none
         focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500
         transition-colors duration-200`,
        disabled && 'opacity-50 cursor-not-allowed',
        className
      )}
    />
  )
}

export default TextArea
