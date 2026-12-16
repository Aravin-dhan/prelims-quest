import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface SettingsState {
  theme: 'light' | 'dark' | 'system' | 'exam'
  dailyQuizTime: string | null
  notifications: {
    dailyQuiz: boolean
    streakReminder: boolean
    weeklyReport: boolean
  }
  soundEnabled: boolean
  hapticsEnabled: boolean
  reducedMotion: boolean
  autoSave: boolean
  offlineMode: boolean

  setTheme: (theme: 'light' | 'dark' | 'system' | 'exam') => void
  setDailyQuizTime: (time: string | null) => void
  toggleNotification: (key: keyof SettingsState['notifications']) => void
  toggleSound: () => void
  toggleHaptics: () => void
  setReducedMotion: (enabled: boolean) => void
  toggleAutoSave: () => void
  setOfflineMode: (enabled: boolean) => void
  initializeTheme: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      dailyQuizTime: null,
      notifications: {
        dailyQuiz: true,
        streakReminder: true,
        weeklyReport: true,
      },
      soundEnabled: true,
      hapticsEnabled: true,
      reducedMotion: false,
      autoSave: true,
      offlineMode: false,

      setTheme: (theme) => {
        set({ theme })
        const root = document.documentElement
        root.classList.remove('light', 'dark', 'exam-mode')
        if (theme === 'system') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          root.classList.add(prefersDark ? 'dark' : 'light')
        } else {
          root.classList.add(theme === 'exam' ? 'exam-mode' : theme)
        }
      },

      setDailyQuizTime: (time) => set({ dailyQuizTime: time }),

      toggleNotification: (key) =>
        set((state) => ({
          notifications: { ...state.notifications, [key]: !state.notifications[key] },
        })),

      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleHaptics: () => set((state) => ({ hapticsEnabled: !state.hapticsEnabled })),
      setReducedMotion: (enabled) => set({ reducedMotion: enabled }),
      toggleAutoSave: () => set((state) => ({ autoSave: !state.autoSave })),
      setOfflineMode: (enabled) => set({ offlineMode: enabled }),

      initializeTheme: () => {
        const { theme } = get()
        const root = document.documentElement
        root.classList.remove('light', 'dark', 'exam-mode')
        if (theme === 'system') {
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          root.classList.add(prefersDark ? 'dark' : 'light')
        } else {
          root.classList.add(theme === 'exam' ? 'exam-mode' : theme)
        }
      },
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
