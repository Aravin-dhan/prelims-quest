import { cn } from '@/lib/utils'
import { NavLink, type Location } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface NavigationItem {
  href: string
  label: string
  icon: LucideIcon
}

interface SidebarProps {
  navigation: NavigationItem[]
  location: Location
  open: boolean
  onClose: () => void
}

export function Sidebar({ navigation, location, open, onClose }: SidebarProps) {
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-64 lg:hidden bg-paper-card dark:bg-slate-card border-r border-paper-border dark:border-slate-border shadow-elevated flex flex-col"
          >
            <div className="flex items-center justify-between h-16 px-4 border-b border-paper-border dark:border-slate-border">
              <span className="font-ui font-semibold text-heading-md text-ink-primary dark:text-slate-ink-primary">
                PrelimsQuest
              </span>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-paper-elevated dark:hover:bg-slate-elevated text-ink-secondary dark:text-slate-ink-secondary" aria-label="Close menu">
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent navigation={navigation} location={location} />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col fixed left-0 top-0 bottom-0 z-40 w-64 bg-paper-card dark:bg-slate-card border-r border-paper-border dark:border-slate-border">
        <div className="flex items-center justify-between h-16 px-4 border-b border-paper-border dark:border-slate-border">
          <span className="font-ui font-semibold text-heading-md text-ink-primary dark:text-slate-ink-primary">
            PrelimsQuest
          </span>
        </div>
        <SidebarContent navigation={navigation} location={location} />
      </aside>
    </>
  )
}

function SidebarContent({ navigation, location }: {
  navigation: NavigationItem[]
  location: Location
}) {
  return (
    <div className="flex flex-col flex-1 overflow-y-auto p-4">
      {/* Navigation */}
      <nav className="mb-6" aria-label="Main navigation">
        <ul className="space-y-1" role="list">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
            const Icon = item.icon
            return (
              <li key={item.href}>
                <NavLink
                  to={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-fast',
                    isActive
                      ? 'bg-accent-light dark:bg-accent/10 text-accent border border-accent/20'
                      : 'text-ink-secondary dark:text-slate-ink-secondary hover:bg-paper-elevated dark:hover:bg-slate-elevated hover:text-ink-primary dark:hover:text-slate-ink-primary'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'text-accent')} aria-hidden="true" />
                  <span className="font-medium text-ui">{item.label}</span>
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="mt-auto border-t border-paper-border dark:border-slate-border pt-4 space-y-2">
        <Button variant="ghost" className="w-full justify-start gap-3" onClick={() => {}}>
          <Settings className="w-5 h-5" />
          <span className="text-ui">Settings</span>
        </Button>
      </div>
    </div>
  )
}