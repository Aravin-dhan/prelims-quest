import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  interactive?: boolean
  variant?: 'default' | 'outlined' | 'elevated'
  onClick?: () => void
}

export const Card = ({
  children,
  className,
  hover = false,
  interactive = false,
  variant = 'default',
  onClick,
}: CardProps) => {
  const variants = {
    default: 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card',
    outlined: 'bg-transparent border-2 border-border-light dark:border-border-dark',
    elevated: 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-elevated',
  }

  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-normal',
        variants[variant],
        hover && 'hover:shadow-card-hover hover:-translate-y-0.5',
        interactive && 'cursor-pointer active:scale-[0.98] active:shadow-card',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined}
    >
      {children}
    </div>
  )
}