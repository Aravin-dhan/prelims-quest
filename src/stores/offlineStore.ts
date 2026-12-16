import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { supabase } from '@/lib/supabase/client'

interface PendingMutation {
  id: string
  type: 'attempt' | 'mock_answer' | 'streak_update' | 'xp_update' | 'badge_earned' | 'spaced_repetition'
  payload: any
  timestamp: number
  retries: number
}

interface OfflineState {
  isOnline: boolean
  pendingMutations: PendingMutation[]
  lastSync: number | null
  syncInProgress: boolean

  addMutation: (mutation: Omit<PendingMutation, 'id' | 'timestamp' | 'retries'>) => void
  removeMutation: (id: string) => void
  incrementRetries: (id: string) => void
  setOnline: (online: boolean) => void
  sync: () => Promise<void>
  startSyncLoop: () => void
  stopSyncLoop: () => void
}

let syncInterval: ReturnType<typeof setInterval> | null = null

export const useOfflineStore = create<OfflineState>()(
  persist(
    (set, get) => ({
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      pendingMutations: [],
      lastSync: null,
      syncInProgress: false,

      addMutation: (mutation) => {
        const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
        set((state) => ({
          pendingMutations: [...state.pendingMutations, { ...mutation, id, timestamp: Date.now(), retries: 0 }],
        }))
      },

      removeMutation: (id) => set((state) => ({
        pendingMutations: state.pendingMutations.filter((m) => m.id !== id),
      })),

      incrementRetries: (id) => set((state) => ({
        pendingMutations: state.pendingMutations.map((m) =>
          m.id === id ? { ...m, retries: m.retries + 1 } : m
        ),
      })),

      setOnline: (online) => {
        set({ isOnline: online })
        if (online) {
          get().sync()
        }
      },

      sync: async () => {
        const { pendingMutations, syncInProgress } = get()
        if (syncInProgress || pendingMutations.length === 0) return

        set({ syncInProgress: true })

        for (const mutation of pendingMutations) {
          try {
            let error = null

            switch (mutation.type) {
              case 'attempt':
                const { error: attemptError } = await supabase.from('attempts').insert(mutation.payload)
                error = attemptError
                break
              case 'mock_answer':
                const { error: mockError } = await supabase.from('mock_questions').upsert(mutation.payload)
                error = mockError
                break
              case 'streak_update':
                const { error: streakError } = await supabase.from('streaks').upsert(mutation.payload)
                error = streakError
                break
              case 'xp_update':
                const { error: xpError } = await supabase.rpc('increment_user_xp', mutation.payload)
                error = xpError
                break
              case 'badge_earned':
                const { error: badgeError } = await supabase.from('user_badges').insert(mutation.payload)
                error = badgeError
                break
              case 'spaced_repetition':
                const { error: srError } = await supabase.from('spaced_repetition').upsert(mutation.payload)
                error = srError
                break
            }

            if (error) {
              get().incrementRetries(mutation.id)
              if (mutation.retries >= 3) {
                console.error('Mutation failed after 3 retries:', mutation)
              }
            } else {
              get().removeMutation(mutation.id)
            }
          } catch (err) {
            get().incrementRetries(mutation.id)
            console.error('Sync error:', err)
          }
        }

        set({ syncInProgress: false, lastSync: Date.now() })
      },

      startSyncLoop: () => {
        if (syncInterval) return
        syncInterval = setInterval(() => {
          if (get().isOnline && get().pendingMutations.length > 0) {
            get().sync()
          }
        }, 30000) // Sync every 30 seconds
      },

      stopSyncLoop: () => {
        if (syncInterval) {
          clearInterval(syncInterval)
          syncInterval = null
        }
      },
    }),
    {
      name: 'offline-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        pendingMutations: state.pendingMutations,
        lastSync: state.lastSync,
      }),
    }
  )
)

// Initialize online/offline listeners
if (typeof window !== 'undefined') {
  window.addEventListener('online', () => useOfflineStore.getState().setOnline(true))
  window.addEventListener('offline', () => useOfflineStore.getState().setOnline(false))
  useOfflineStore.getState().startSyncLoop()
}