import { cn, getInitials } from '@/lib/utils'

interface AvatarProps {
  src?: string | null
  fallback?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  className?: string
  status?: 'online' | 'offline' | 'busy' | 'away'
  shape?: 'circle' | 'square'
}

const sizeClasses = {
  xs: 'w-6 h-6 text-xs',
  sm: 'w-8 h-8 text-sm',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-24 h-24 text-2xl',
}

const statusSizeClasses = {
  xs: 'w-1.5 h-1.5',
  sm: 'w-2 h-2',
  md: 'w-2.5 h-2.5',
  lg: 'w-3 h-3',
  xl: 'w-4 h-4',
  '2xl': 'w-5 h-5',
}

const statusColors = {
  online: 'bg-success',
  offline: 'bg-text-muted-light dark:bg-text-muted-dark',
  busy: 'bg-danger',
  away: 'bg-warning',
}

export const Avatar = ({
  src,
  fallback = '?',
  size = 'md',
  className,
  status,
  shape = 'circle',
}: AvatarProps) => {
  const initials = getInitials(fallback)

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      <div
        className={cn(
          'overflow-hidden bg-accent/20 text-accent font-medium flex items-center justify-center',
          sizeClasses[size],
          shape === 'circle' ? 'rounded-full' : 'rounded-xl'
        )}
        aria-label={fallback}
      >
        {src ? (
          <img
            src={src}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 border-2 border-surface-light dark:border-surface-dark rounded-full',
            statusSizeClasses[size],
            statusColors[status]
          )}
          aria-label={status}
        />
      )}
    </div>
  )
}