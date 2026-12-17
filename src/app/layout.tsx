import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, BookOpen, Timer, BarChart3, Settings, Menu, Target } from 'lucide-react'
import { BottomNav } from '@/components/layout/BottomNav'
import { Sidebar } from '@/components/layout/Sidebar'

const navigation = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '/daily', label: 'Daily Quiz', icon: BookOpen },
  { href: '/practice', label: 'Practice', icon: Target },
  { href: '/mock', label: 'Mock Tests', icon: Timer },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/profile', label: 'Settings', icon: Settings },
]

export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  if (!mounted) {
    return (
      <div className="fixed inset-0 bg-paper-canvas dark:bg-slate-canvas flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper-canvas dark:bg-slate-canvas">
      {/* Mobile bottom nav */}
      <BottomNav navigation={navigation} location={location} />

      {/* Desktop sidebar */}
      <Sidebar
        navigation={navigation}
        location={location}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Main content */}
      <main className="lg:pl-64 pb-24 lg:pb-0 min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 bg-paper-card/80 dark:bg-slate-card/80 backdrop-blur-md border-b border-paper-border dark:border-slate-border">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-xl bg-paper-card dark:bg-slate-card border border-paper-border dark:border-slate-border text-ink-primary dark:text-slate-ink-primary"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <span className="font-ui font-semibold text-heading-md text-ink-primary dark:text-slate-ink-primary">
                PrelimsQuest
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="p-2 rounded-xl bg-paper-card dark:bg-slate-card border border-paper-border dark:border-slate-border text-ink-secondary dark:text-slate-ink-secondary"
                aria-label="Settings"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="p-4 lg:p-6 pt-4 lg:pt-6 animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  )
}