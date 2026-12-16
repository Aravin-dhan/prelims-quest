import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline' | 'xp' | 'streak'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  dot?: boolean
  icon?: ReactNode
}

const variants = {
  default: 'bg-border-light dark:bg-border-dark text-text-secondary-light dark:text-text-secondary-dark',
  success: 'bg-success/10 text-success border border-success/20',
  warning: 'bg-warning/10 text-warning border border-warning/20',
  danger: 'bg-danger/10 text-danger border border-danger/20',
  info: 'bg-primary/10 text-primary border border-primary/20',
  outline: 'bg-transparent border-2 border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark',
  xp: 'bg-gradient-to-r from-accent to-accent-hover text-primary-900 shadow-lg shadow-accent/30',
  streak: 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30',
}

const sizes = {
  sm: 'px-2 py-0.5 text-xs gap-1',
  md: 'px-2.5 py-1 text-xs gap-1.5',
  lg: 'px-3 py-1.5 text-sm gap-2',
}

export const Badge = ({ children, variant = 'default', size = 'md', className, dot, icon }: BadgeProps) => {
  return (
    <span
      className={cn(
        'badge-base inline-flex items-center font-medium',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {dot && <span className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', variants[variant].includes('bg-') ? 'bg-current' : 'bg-text-muted')} />}
      {icon}
      {children}
    </span>
  )
}