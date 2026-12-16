import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface TooltipProps {
  content: ReactNode
  children: ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
  delay?: number
  className?: string
}

const positionClasses = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
}

const arrowPositionClasses = {
  top: 'bottom-[-4px] left-1/2 -translate-x-1/2 border-t-border-dark',
  bottom: 'top-[-4px] left-1/2 -translate-x-1/2 border-b-border-dark',
  left: 'right-[-4px] top-1/2 -translate-y-1/2 border-l-border-dark',
  right: 'left-[-4px] top-1/2 -translate-y-1/2 border-r-border-dark',
}

export const Tooltip = ({ content, children, position = 'top', delay = 200, className }: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>()
  const childRef = useRef<HTMLDivElement>(null)

  const show = () => {
    timeoutRef.current = setTimeout(() => setIsVisible(true), delay)
  }

  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsVisible(false)
  }

  useEffect(() => {
    const child = childRef.current
    if (!child) return

    child.addEventListener('mouseenter', show)
    child.addEventListener('mouseleave', hide)
    child.addEventListener('focus', show)
    child.addEventListener('blur', hide)

    return () => {
      child.removeEventListener('mouseenter', show)
      child.removeEventListener('mouseleave', hide)
      child.removeEventListener('focus', show)
      child.removeEventListener('blur', hide)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [delay])

  return (
    <div ref={childRef} className="relative inline-block" tabIndex={0}>
      {children}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: position === 'top' ? 4 : position === 'bottom' ? -4 : 0, x: position === 'left' ? 4 : position === 'right' ? -4 : 0 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className={cn(
              'absolute z-50 px-3 py-2 text-xs font-medium text-white bg-gray-900 dark:bg-gray-100 dark:text-gray-900 rounded-lg shadow-lg whitespace-nowrap pointer-events-none',
              positionClasses[position],
              className
            )}
            role="tooltip"
          >
            {content}
            <div
              className={cn(
                'absolute w-0 h-0 border-4 border-transparent',
                arrowPositionClasses[position]
              )}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}