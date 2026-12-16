import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  badge?: string | number
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
  variant?: 'default' | 'pills' | 'underline'
  className?: string
  vertical?: boolean
}

export const Tabs = ({ tabs, activeTab, onChange, variant = 'default', className, vertical = false }: TabsProps) => {
  const indicatorRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  useEffect(() => {
    const activeTabEl = tabRefs.current.get(activeTab)
    const indicator = indicatorRef.current
    if (activeTabEl && indicator && variant === 'underline') {
      const parent = activeTabEl.parentElement
      if (parent) {
        indicator.style.width = `${activeTabEl.offsetWidth}px`
        indicator.style.transform = `translateX(${activeTabEl.offsetLeft}px)`
      }
    }
  }, [activeTab, variant])

  const baseStyles = 'relative z-10 px-4 py-2.5 rounded-xl font-medium transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    default: 'text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-surface-hover data-[active]:text-accent data-[active]:bg-accent/10',
    pills: 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-surface-hover data-[active]:bg-accent data-[active]:text-primary-900 data-[active]:shadow-lg data-[active]:shadow-accent/30',
    underline: 'text-text-secondary-light dark:text-text-secondary-dark hover:text-text-primary-light dark:hover:text-text-primary-dark pb-2 data-[active]:text-accent',
  }

  return (
    <div className={cn('flex', vertical && 'flex-col', className)} role="tablist" aria-orientation={vertical ? 'vertical' : 'horizontal'}>
      {variant === 'underline' && (
        <motion.div
          ref={indicatorRef}
          className="tab-indicator absolute bottom-0 left-0 h-0.5 bg-accent rounded-full"
          style={{ width: 0, transform: 'translateX(0)' }}
        />
      )}
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            ref={(el) => { if (el) tabRefs.current.set(tab.id, el) }}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            onClick={() => !tab.disabled && onChange(tab.id)}
            disabled={tab.disabled}
            className={cn(
              baseStyles,
              variants[variant],
              vertical && 'w-full justify-start',
              !vertical && 'whitespace-nowrap'
            )}
            data-active={isActive}
          >
            {tab.icon && <span className="flex-shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge && (
              <span className={cn(
                'ml-2 px-1.5 py-0.5 text-xs font-bold rounded-full',
                isActive ? 'bg-primary-900/30 text-accent' : 'bg-border-light dark:bg-border-dark text-text-muted-light dark:text-text-muted-dark'
              )}>
                {tab.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

interface TabPanelsProps {
  tabs: Tab[]
  activeTab: string
  children: (tab: Tab) => ReactNode
  className?: string
}

export const TabPanels = ({ tabs, activeTab, children, className }: TabPanelsProps) => {
  const activeTabData = tabs.find(t => t.id === activeTab)
  if (!activeTabData) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.2 }}
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className={cn('animate-fade-in', className)}
      >
        {children(activeTabData)}
      </motion.div>
    </AnimatePresence>
  )
}