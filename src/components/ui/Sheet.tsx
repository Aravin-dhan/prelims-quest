import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SheetProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  description?: string
  children: ReactNode
  side?: 'bottom' | 'right' | 'left'
  size?: 'sm' | 'md' | 'lg' | 'full'
  showHandle?: boolean
  showCloseButton?: boolean
}

const sizeClasses = {
  bottom: { sm: 'max-h-[40vh]', md: 'max-h-[60vh]', lg: 'max-h-[80vh]', full: 'max-h-[95vh]' },
  right: { sm: 'max-w-[320px]', md: 'max-w-[480px]', lg: 'max-w-[640px]', full: 'max-w-[90vw]' },
  left: { sm: 'max-w-[320px]', md: 'max-w-[480px]', lg: 'max-w-[640px]', full: 'max-w-[90vw]' },
}

const sideClasses = {
  bottom: 'fixed bottom-0 left-0 right-0 rounded-t-2xl animate-slide-up',
  right: 'fixed right-0 top-0 bottom-0 rounded-l-2xl animate-slide-in-right',
  left: 'fixed left-0 top-0 bottom-0 rounded-r-2xl animate-slide-in-left',
}

export const Sheet = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  side = 'bottom',
  size = 'md',
  showHandle = true,
  showCloseButton = true,
}: SheetProps) => {
  if (!isOpen) return null

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="sheet-overlay"
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: side === 'bottom' ? 100 : 0, x: side === 'right' ? 100 : side === 'left' ? -100 : 0 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        exit={{ opacity: 0, y: side === 'bottom' ? 100 : 0, x: side === 'right' ? 100 : side === 'left' ? -100 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className={cn(
          'sheet-content bg-surface-light dark:bg-surface-dark shadow-modal z-50 flex flex-col',
          sideClasses[side],
          sizeClasses[side][size]
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'sheet-title' : undefined}
        aria-describedby={description ? 'sheet-description' : undefined}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-light dark:border-border-dark sticky top-0 bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 flex-1">
            {showHandle && (
              <div className="w-8 h-1 rounded-full bg-border-light dark:bg-border-dark mx-auto" />
            )}
            <div className="flex-1">
              {title && <h2 id="sheet-title" className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark">{title}</h2>}
              {description && <p id="sheet-description" className="mt-0.5 text-body-sm text-text-secondary-light dark:text-text-secondary-dark">{description}</p>}
            </div>
          </div>
          {showCloseButton && (
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-hover transition-colors" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}