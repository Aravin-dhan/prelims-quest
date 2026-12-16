import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
  decorative?: boolean
  children?: ReactNode
}

export const Separator = ({ orientation = 'horizontal', className, decorative = true, children }: SeparatorProps) => {
  if (children) {
    return (
      <div className={cn('flex items-center gap-4', className)} role={decorative ? 'separator' : undefined} aria-orientation={orientation}>
        <div className="flex-1 h-px bg-border-light dark:bg-border-dark" />
        <span className="text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark whitespace-nowrap">{children}</span>
        <div className="flex-1 h-px bg-border-light dark:bg-border-dark" />
      </div>
    )
  }

  return (
    <hr
      className={cn(
        'border-0',
        orientation === 'horizontal' ? 'w-full h-px' : 'h-full w-px',
        'bg-border-light dark:bg-border-dark',
        className
      )}
      role={decorative ? 'separator' : undefined}
      aria-orientation={orientation}
    />
  )
}

export const SectionDivider = ({ label }: { label: string }) => (
  <Separator children={label} className="my-6" />
)