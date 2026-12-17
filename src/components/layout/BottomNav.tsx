import { cn } from '@/lib/utils'
import { NavLink, type Location } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface NavigationItem {
  href: string
  label: string
  icon: LucideIcon
  badge?: string | null
}

interface BottomNavProps {
  navigation: NavigationItem[]
  location: Location
}

export function BottomNav({ navigation, location }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-paper-card dark:bg-slate-card border-t border-paper-border dark:border-slate-border shadow-elevated safe-area-bottom">
      <div className="grid grid-cols-5 gap-0.5 px-1.5 py-2">
        {navigation.slice(0, 5).map((item) => {
          const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
          const Icon = item.icon
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl transition-all duration-fast min-h-[56px]',
                isActive
                  ? 'text-accent bg-accent-light dark:bg-accent/10'
                  : 'text-ink-muted dark:text-slate-ink-muted active:bg-paper-elevated dark:active:bg-slate-elevated'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </motion.div>
              <span className="text-tiny font-medium text-ui">{item.label}</span>
              {item.badge === 'daily' && (
                <motion.span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-semantic-correct text-white text-tiny font-bold flex items-center justify-center"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="text-[9px]" role="img" aria-label="streak">🔥</span>
                </motion.span>
              )}
              {item.badge === 'squad' && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-semantic-correct text-white text-tiny font-bold flex items-center justify-center">
                  •
                </span>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}