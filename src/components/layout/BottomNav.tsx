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
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-surface-light dark:bg-surface-dark border-t border-border-light dark:border-border-dark shadow-elevated">
      <div className="grid grid-cols-4 gap-1 px-2 py-2">
        {navigation.slice(0, 4).map((item) => {
          const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
          const Icon = item.icon
          return (
            <NavLink
              key={item.href}
              to={item.href}
              className={cn(
                'relative flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-xl transition-all duration-fast',
                isActive
                  ? 'text-accent bg-accent/10'
                  : 'text-text-muted-light dark:text-text-muted-dark active:bg-surface-hover'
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
              <span className="text-tiny font-medium">{item.label}</span>
              {item.badge === 'daily' && (
                <motion.span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-primary-900 text-tiny font-bold flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🔥
                </motion.span>
              )}
              {item.badge === 'squad' && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-success text-white text-tiny font-bold flex items-center justify-center">
                  •
                </span>
              )}
            </NavLink>
          )
        })}
      </div>
      {/* Center FAB for primary action */}
      <div className="relative -mt-6 flex justify-center pb-6">
        <NavLink
          to="/daily"
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-hover shadow-lg shadow-accent/40 flex items-center justify-center text-primary-900 transition-all duration-fast hover:scale-105 active:scale-95"
          aria-label="Start Daily Quiz"
        >
          <motion.span
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            🚀
          </motion.span>
        </NavLink>
      </div>
    </nav>
  )
}