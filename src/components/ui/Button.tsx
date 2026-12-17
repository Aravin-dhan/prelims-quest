import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { soundEngine } from '@/lib/sound-engine'

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'outline' | 'tactile'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  iconLeft?: ReactNode
  iconRight?: ReactNode
  fullWidth?: boolean
  children: ReactNode
  sound?: 'tap' | 'select' | 'none'
  haptic?: 'light' | 'medium' | 'heavy' | 'selection' | 'success' | 'warning' | 'error' | 'none'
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
  sound = 'tap',
  haptic = 'light',
  onClick,
  ...props
}: ButtonProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled && !loading) {
      if (sound !== 'none') soundEngine.play(sound)
      if (haptic !== 'none') soundEngine.triggerHaptic(haptic)
    }
    onClick?.(e)
  }

  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-hover active:bg-accent-pressed shadow-[0_3px_0_0_#C2410C] hover:shadow-[0_4px_0_0_#C2410C] active:shadow-[0_1px_0_0_#C2410C] active:translate-y-[2px] focus-visible:ring-accent',
    secondary: 'bg-paper-card dark:bg-slate-card border border-paper-border dark:border-slate-border text-ink-primary dark:text-slate-ink-primary hover:bg-paper-elevated dark:hover:bg-slate-elevated focus-visible:ring-paper-border dark:focus-visible:ring-slate-border active:translate-y-[1px]',
    ghost: 'text-ink-secondary dark:text-slate-ink-secondary hover:bg-paper-elevated dark:hover:bg-slate-elevated focus-visible:ring-paper-border dark:focus-visible:ring-slate-border active:translate-y-[1px]',
    danger: 'bg-semantic-wrong text-white hover:bg-semantic-wrong/90 shadow-[0_3px_0_0_#991B1B] active:shadow-[0_1px_0_0_#991B1B] active:translate-y-[2px] focus-visible:ring-semantic-wrong',
    success: 'bg-semantic-correct text-white hover:bg-semantic-correct/90 shadow-[0_3px_0_0_#047857] active:shadow-[0_1px_0_0_#047857] active:translate-y-[2px] focus-visible:ring-semantic-correct',
    outline: 'border-2 border-accent text-accent hover:bg-accent-light dark:hover:bg-accent/10 focus-visible:ring-accent active:translate-y-[1px]',
    tactile: 'bg-paper-card dark:bg-slate-card border border-paper-border dark:border-slate-border text-ink-primary dark:text-slate-ink-primary shadow-[0_3px_0_0_#E6E4DD] dark:shadow-[0_3px_0_0_#272C34] hover:shadow-[0_4px_0_0_#E6E4DD] dark:hover:shadow-[0_4px_0_0_#272C34] active:shadow-[0_1px_0_0_#E6E4DD] dark:active:shadow-[0_1px_0_0_#272C34] active:translate-y-[2px] focus-visible:ring-paper-border dark:focus-visible:ring-slate-border',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5 min-h-[40px]',
    md: 'px-4 py-2 text-base gap-2 min-h-[44px]',
    lg: 'px-6 py-3 text-lg gap-2.5 min-h-[52px]',
    xl: 'px-8 py-4 text-xl gap-3 min-h-[60px]',
  }

  return (
    <motion.button
      className={cn(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      whileTap={whileTap}
      disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {!loading && iconLeft}
      {children}
      {!loading && iconRight}
    </motion.button>
  )
}