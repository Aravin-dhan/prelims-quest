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
  variant?: 'default' | 'pills' | 'underline' | 'segmented'
  className?: string
  vertical?: boolean
}

export const Tabs = ({ tabs, activeTab, onChange, variant = 'default', className, vertical = false }: TabsProps) => {
  const indicatorRef = useRef<HTMLDivElement>(null)
  const tabRefs = useRef<Map<string, HTMLButtonElement>>(new Map())

  useEffect(() => {
    const activeTabEl = tabRefs.current.get(activeTab)
    const indicator = indicatorRef.current
    if (activeTabEl && indicator && (variant === 'underline' || variant === 'segmented')) {
      const parent = activeTabEl.parentElement
      if (parent) {
        indicator.style.width = `${activeTabEl.offsetWidth}px`
        indicator.style.transform = `translateX(${activeTabEl.offsetLeft}px)`
      }
    }
  }, [activeTab, variant])

  const baseStyles = 'relative z-10 px-4 py-2.5 rounded-xl font-medium transition-all duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    default: 'text-ink-secondary dark:text-slate-ink-secondary hover:text-ink-primary dark:hover:text-slate-ink-primary hover:bg-paper-elevated dark:hover:bg-slate-elevated data-[active=true]:text-accent data-[active=true]:bg-accent-light dark:data-[active=true]:bg-accent/10',
    pills: 'text-ink-secondary dark:text-slate-ink-secondary hover:bg-paper-elevated dark:hover:bg-slate-elevated data-[active=true]:bg-accent data-[active=true]:text-white data-[active=true]:shadow-card-hover',
    underline: 'text-ink-secondary dark:text-slate-ink-secondary hover:text-ink-primary dark:hover:text-slate-ink-primary pb-2 data-[active=true]:text-accent',
    segmented: 'text-ink-secondary dark:text-slate-ink-secondary data-[active=true]:text-ink-primary dark:data-[active=true]:text-slate-ink-primary',
  }

  return (
    <div className={cn('flex items-center gap-1', vertical && 'flex-col', className)} role="tablist" aria-orientation={vertical ? 'vertical' : 'horizontal'}>
      {(variant === 'underline' || variant === 'segmented') && (
        <motion.div
          ref={indicatorRef}
          className={cn(
            'absolute bottom-0 left-0 h-0.5 bg-accent rounded-full transition-transform duration-fast ease-out',
            variant === 'segmented' && 'bg-paper-card dark:bg-slate-card shadow-card rounded-xl h-[calc(100%-4px)] bottom-2 top-2'
          )}
          style={{ width: 0, transform: 'translateX(0)' }}
          animate={{ width: tabRefs.current.get(activeTab)?.offsetWidth || 0, transform: `translateX(${tabRefs.current.get(activeTab)?.offsetLeft || 0}px)` }}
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
                isActive ? 'bg-accent/20 text-accent' : 'bg-paper-border dark:bg-slate-border text-ink-muted dark:text-slate-ink-muted'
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