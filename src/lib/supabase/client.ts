import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { SEED_QUESTIONS, type SeedQuestion } from '@/data/seedQuestions'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    })
  : (createClient('https://placeholder.supabase.co', 'placeholder-anon-key') as SupabaseClient)

export interface LocalAttempt {
  question_id: string
  selected_option: string
  is_correct: boolean
  time_taken_ms: number
  eliminated_options: string[]
  flagged: boolean
  mode: 'daily' | 'practice' | 'mock' | 'spaced'
  created_at: string
  subject: string
  topic: string
}

const LOCAL_ATTEMPTS_KEY = 'prelimsquest_attempts'
const LOCAL_MOCKS_KEY = 'prelimsquest_mocks'

export function getLocalAttempts(): LocalAttempt[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_ATTEMPTS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveLocalAttempt(attempt: LocalAttempt) {
  const attempts = getLocalAttempts()
  attempts.unshift(attempt)
  localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(attempts.slice(0, 1000)))
}

export function getLocalMocks(): any[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_MOCKS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveLocalMock(mockRecord: any) {
  const mocks = getLocalMocks()
  mocks.unshift(mockRecord)
  localStorage.setItem(LOCAL_MOCKS_KEY, JSON.stringify(mocks.slice(0, 50)))
}

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  let seed = 0
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0
  }
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0
    const j = seed % (i + 1)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export const supabaseHelpers = {
  async getDailyQuestions(date: string, count = 10): Promise<{ data: SeedQuestion[]; error: null }> {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .limit(count)
      if (!error && data && data.length > 0) {
        return { data: data as unknown as SeedQuestion[], error: null }
      }
    }
    const picked = deterministicShuffle(SEED_QUESTIONS, date).slice(0, count)
    return { data: picked, error: null }
  },

  async getQuestionsByTopic(topicName: string, difficulty?: string, limit = 20): Promise<{ data: SeedQuestion[]; error: null }> {
    let filtered = SEED_QUESTIONS.filter(
      (q) => q.topic.toLowerCase() === topicName.toLowerCase()
    )
    if (difficulty && difficulty !== 'all') {
      filtered = filtered.filter((q) => q.difficulty === difficulty)
    }
    return { data: filtered.slice(0, limit), error: null }
  },

  async getRandomQuestions(subjectCode?: string, count = 10, topicName?: string): Promise<{ data: SeedQuestion[]; error: null }> {
    let pool = SEED_QUESTIONS
    if (subjectCode && subjectCode !== 'all') {
      pool = pool.filter((q) => q.subject.toLowerCase() === subjectCode.toLowerCase())
    }
    if (topicName) {
      pool = pool.filter((q) => q.topic.toLowerCase() === topicName.toLowerCase())
    }
    if (pool.length === 0) pool = SEED_QUESTIONS
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count)
    return { data: shuffled, error: null }
  },

  async getAllSeedQuestions(): Promise<SeedQuestion[]> {
    return SEED_QUESTIONS
  },

  async getUserStats() {
    const attempts = getLocalAttempts()
    const mocks = getLocalMocks()
    return { attempts, mocks }
  },
}
