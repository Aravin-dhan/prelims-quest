import { cn } from '@/lib/utils'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  color?: 'accent' | 'primary' | 'success' | 'white'
}

const sizeClasses = {
  sm: 'w-4 h-4 border-2',
  md: 'w-6 h-6 border-2',
  lg: 'w-10 h-10 border-3',
}

const colorClasses = {
  accent: 'border-accent border-t-transparent',
  primary: 'border-primary border-t-transparent',
  success: 'border-success border-t-transparent',
  white: 'border-white border-t-transparent',
}

export const Spinner = ({ size = 'md', className, color = 'accent' }: SpinnerProps) => {
  return (
    <div
      className={cn(
        'rounded-full animate-spin',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export const SpinnerDots = ({ className, color = 'accent' }: { className?: string; color?: 'accent' | 'primary' | 'success' }) => {
  const colors = {
    accent: 'bg-accent',
    primary: 'bg-primary',
    success: 'bg-success',
  }

  return (
    <div className={cn('flex items-center gap-1', className)} role="status" aria-label="Loading">
      <span className={cn('w-2 h-2 rounded-full animate-bounce', colors[color])} style={{ animationDelay: '0ms' }} />
      <span className={cn('w-2 h-2 rounded-full animate-bounce', colors[color])} style={{ animationDelay: '150ms' }} />
      <span className={cn('w-2 h-2 rounded-full animate-bounce', colors[color])} style={{ animationDelay: '300ms' }} />
      <span className="sr-only">Loading...</span>
    </div>
  )
}

export const SpinnerRing = ({ size = 40, strokeWidth = 3, color = 'accent', className }: { size?: number; strokeWidth?: number; color?: 'accent' | 'primary' | 'success'; className?: string }) => {
  const colors = {
    accent: 'stroke-accent',
    primary: 'stroke-primary',
    success: 'stroke-success',
  }

  return (
    <svg
      className={cn('animate-spin', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role="status"
      aria-label="Loading"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth={strokeWidth}
      />
      <path
        className={cn('opacity-75', colors[color])}
        fill="none"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <span className="sr-only">Loading...</span>
    </svg>
  )
}