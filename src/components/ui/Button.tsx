import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  fullWidth?: boolean
  children: ReactNode
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading,
  iconLeft,
  iconRight,
  fullWidth,
  className,
  children,
  disabled,
  whileTap = { scale: 0.97 },
  ...props
}: ButtonProps) => {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary: 'bg-accent text-primary-900 hover:bg-accent-hover active:bg-accent-active shadow-lg shadow-accent/30 focus-visible:ring-accent',
    secondary: 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-primary-light dark:text-text-primary-dark hover:bg-surface-hover focus-visible:ring-border',
    ghost: 'text-text-primary-light dark:text-text-primary-dark hover:bg-surface-hover focus-visible:ring-border',
    danger: 'bg-danger text-white hover:bg-danger/90 shadow-lg shadow-danger/30 focus-visible:ring-danger',
    success: 'bg-success text-white hover:bg-success/90 shadow-lg shadow-success/30 focus-visible:ring-success',
    outline: 'border-2 border-accent text-accent hover:bg-accent/10 focus-visible:ring-accent',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-base gap-2',
    lg: 'px-6 py-3 text-lg gap-2.5',
    xl: 'px-8 py-4 text-xl gap-3',
  }

  return (
    <motion.button
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      whileTap={whileTap}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {!loading && iconLeft}
      {children}
      {!loading && iconRight}
    </motion.button>
  )
}