import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import type { InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  floatingLabel?: boolean
}

export const Input = ({ label, error, helperText, iconLeft, iconRight, floatingLabel, className, id, ...props }: InputProps) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className={cn('block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1.5', floatingLabel && 'peer')}>
          {label}
        </label>
      )}
      <div className="relative">
        {iconLeft && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted-light dark:text-text-muted-dark pointer-events-none">
            {iconLeft}
          </div>
        )}
        <input
          id={inputId}
          className={cn(
            'input-base',
            iconLeft && 'pl-10',
            iconRight && 'pr-10',
            error && 'input-error',
            floatingLabel && 'peer',
            className
          )}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted-light dark:text-text-muted-dark pointer-events-none">
            {iconRight}
          </div>
        )}
      </div>
      {error && (
        <motion.p id={`${inputId}-error`} className="mt-1.5 text-sm text-danger flex items-center gap-1" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}>
          <span className="w-3 h-3" role="img" aria-label="error">⚠️</span>
          {error}
        </motion.p>
      )}
      {helperText && !error && (
        <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-text-muted-light dark:text-text-muted-dark">
          {helperText}
        </p>
      )}
    </div>
  )
}