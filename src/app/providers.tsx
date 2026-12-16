import { createContext, useContext, useEffect, type ReactNode } from 'react'
import { MotionConfig } from 'framer-motion'
import { supabase } from '@/lib/supabase/client'
import { useSettingsStore } from '@/stores/settingsStore'

interface SupabaseContextType {
  supabase: typeof supabase
}

const SupabaseContext = createContext<SupabaseContextType | null>(null)

export function useSupabase() {
  const context = useContext(SupabaseContext)
  if (!context) throw new Error('useSupabase must be used within SupabaseProvider')
  return context
}

export function Providers({ children }: { children: ReactNode }) {
  const { initializeTheme, reducedMotion } = useSettingsStore()

  useEffect(() => {
    initializeTheme()
  }, [initializeTheme])

  return (
    <SupabaseContext.Provider value={{ supabase }}>
      <MotionConfig
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        reducedMotion={reducedMotion ? 'always' : 'user'}
      >
        {children}
      </MotionConfig>
    </SupabaseContext.Provider>
  )
}
