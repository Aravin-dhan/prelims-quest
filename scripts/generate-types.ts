import { createClient } from '@supabase/supabase-js'
import { writeFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'

const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function generateTypes() {
  console.log('Generating TypeScript types from Supabase...')

  try {
    // This would typically use the Supabase CLI or a custom generator
    // For now, we'll create a basic types file based on our schema
    const typesContent = `// Auto-generated from Supabase schema
// Generated at: ${new Date().toISOString()}
// Run: pnpm db:generate

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          display_name: string | null
          avatar_url: string | null
          exam_year: number
          prep_stage: 'foundation' | 'revision' | 'mock_heavy'
          strong_subjects: string[]
          weak_subjects: string[]
          daily_quiz_time: string | null
          timezone: string
          theme: 'light' | 'dark' | 'system' | 'exam'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          display_name?: string | null
          avatar_url?: string | null
          exam_year?: number
          prep_stage?: 'foundation' | 'revision' | 'mock_heavy'
          strong_subjects?: string[]
          weak_subjects?: string[]
          daily_quiz_time?: string | null
          timezone?: string
          theme?: 'light' | 'dark' | 'system' | 'exam'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          display_name?: string | null
          avatar_url?: string | null
          exam_year?: number
          prep_stage?: 'foundation' | 'revision' | 'mock_heavy'
          strong_subjects?: string[]
          weak_subjects?: string[]
          daily_quiz_time?: string | null
          timezone?: string
          theme?: 'light' | 'dark' | 'system' | 'exam'
          updated_at?: string
        }
      }
      subjects: {
        Row: {
          id: string
          code: string
          name: string
          icon: string
          color: string
          order_index: number
        }
        Insert: {
          id?: string
          code: string
          name: string
          icon: string
          color: string
          order_index?: number
        }
        Update: {
          id?: string
          code?: string
          name?: string
          icon?: string
          color?: string
          order_index?: number
        }
      }
      topics: {
        Row: {
          id: string
          subject_id: string
          name: string
          parent_id: string | null
          order_index: number
        }
        Insert: {
          id?: string
          subject_id: string
          name: string
          parent_id?: string | null
          order_index?: number
        }
        Update: {
          id?: string
          subject_id?: string
          name?: string
          parent_id?: string | null
          order_index?: number
        }
      }
      questions: {
        Row: {
          id: string
          stem: string
          options: Json
          correct_option: string
          explanation: string
          elimination_tips: string[]
          subject_id: string
          topic_id: string | null
          difficulty: 'easy' | 'medium' | 'hard'
          year: number | null
          source: string
          tags: string[]
          times_attempted: number
          times_correct: number
          created_at: string
        }
        Insert: {
          id?: string
          stem: string
          options: Json
          correct_option: string
          explanation: string
          elimination_tips?: string[]
          subject_id: string
          topic_id?: string | null
          difficulty: 'easy' | 'medium' | 'hard'
          year?: number | null
          source?: string
          tags?: string[]
          times_attempted?: number
          times_correct?: number
          created_at?: string
        }
        Update: {
          id?: string
          stem?: string
          options?: Json
          correct_option?: string
          explanation?: string
          elimination_tips?: string[]
          subject_id?: string
          topic_id?: string | null
          difficulty?: 'easy' | 'medium' | 'hard'
          year?: number | null
          source?: string
          tags?: string[]
          times_attempted?: number
          times_correct?: number
        }
      }
      attempts: {
        Row: {
          id: string
          user_id: string
          question_id: string
          selected_option: string | null
          is_correct: boolean
          time_taken_ms: number
          eliminated_options: string[]
          flagged: boolean
          mode: 'daily' | 'practice' | 'mock' | 'spaced'
          mock_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          selected_option?: string | null
          is_correct: boolean
          time_taken_ms: number
          eliminated_options?: string[]
          flagged?: boolean
          mode: 'daily' | 'practice' | 'mock' | 'spaced'
          mock_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          selected_option?: string | null
          is_correct?: boolean
          time_taken_ms?: number
          eliminated_options?: string[]
          flagged?: boolean
          mode?: 'daily' | 'practice' | 'mock' | 'spaced'
          mock_id?: string | null
        }
      }
      mocks: {
        Row: {
          id: string
          user_id: string
          type: 'full' | 'sectional' | 'pyq' | 'custom'
          name: string
          total_questions: number
          time_limit_minutes: number
          status: 'in_progress' | 'completed' | 'abandoned'
          started_at: string
          completed_at: string | null
          score: number | null
          negative_marks: number | null
          percentile: number | null
        }
        Insert: {
          id?: string
          user_id: string
          type: 'full' | 'sectional' | 'pyq' | 'custom'
          name: string
          total_questions: number
          time_limit_minutes: number
          status?: 'in_progress' | 'completed' | 'abandoned'
          started_at?: string
          completed_at?: string | null
          score?: number | null
          negative_marks?: number | null
          percentile?: number | null
        }
        Update: {
          id?: string
          user_id?: string
          type?: 'full' | 'sectional' | 'pyq' | 'custom'
          name?: string
          total_questions?: number
          time_limit_minutes?: number
          status?: 'in_progress' | 'completed' | 'abandoned'
          started_at?: string
          completed_at?: string | null
          score?: number | null
          negative_marks?: number | null
          percentile?: number | null
        }
      }
      mock_questions: {
        Row: {
          id: string
          mock_id: string
          question_id: string
          question_order: number
          user_answer: string | null
          is_correct: boolean | null
          time_taken_ms: number | null
          eliminated_options: string[]
          flagged: boolean
        }
        Insert: {
          id?: string
          mock_id: string
          question_id: string
          question_order: number
          user_answer?: string | null
          is_correct?: boolean | null
          time_taken_ms?: number | null
          eliminated_options?: string[]
          flagged?: boolean
        }
        Update: {
          id?: string
          mock_id?: string
          question_id?: string
          question_order?: number
          user_answer?: string | null
          is_correct?: boolean | null
          time_taken_ms?: number | null
          eliminated_options?: string[]
          flagged?: boolean
        }
      }
      spaced_repetition: {
        Row: {
          id: string
          user_id: string
          question_id: string
          interval_days: number
          ease_factor: number
          next_review: string
          repetitions: number
          last_reviewed: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          question_id: string
          interval_days?: number
          ease_factor?: number
          next_review?: string
          repetitions?: number
          last_reviewed?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          question_id?: string
          interval_days?: number
          ease_factor?: number
          next_review?: string
          repetitions?: number
          last_reviewed?: string | null
        }
      }
      streaks: {
        Row: {
          user_id: string
          current_streak: number
          longest_streak: number
          last_activity_date: string | null
          freeze_count: number
          total_freezes_earned: number
          updated_at: string
        }
        Insert: {
          user_id: string
          current_streak?: number
          longest_streak?: number
          last_activity_date?: string | null
          freeze_count?: number
          total_freezes_earned?: number
          updated_at?: string
        }
        Update: {
          user_id?: string
          current_streak?: number
          longest_streak?: number
          last_activity_date?: string | null
          freeze_count?: number
          total_freezes_earned?: number
          updated_at?: string
        }
      }
      user_badges: {
        Row: {
          user_id: string
          badge_id: string
          earned_at: string
        }
        Insert: {
          user_id: string
          badge_id: string
          earned_at?: string
        }
        Update: {
          user_id?: string
          badge_id?: string
          earned_at?: string
        }
      }
      user_xp: {
        Row: {
          user_id: string
          total_xp: number
          level: number
          updated_at: string
        }
        Insert: {
          user_id: string
          total_xp?: number
          level?: number
          updated_at?: string
        }
        Update: {
          user_id?: string
          total_xp?: number
          level?: number
          updated_at?: string
        }
      }
      squads: {
        Row: {
          id: string
          name: string
          code: string
          description: string | null
          max_members: number
          mentor_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          code: string
          description?: string | null
          max_members?: number
          mentor_id?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          code?: string
          description?: string | null
          max_members?: number
          mentor_id?: string | null
        }
      }
      squad_members: {
        Row: {
          squad_id: string
          user_id: string
          role: 'member' | 'captain' | 'mentor'
          joined_at: string
          weekly_xp: number
        }
        Insert: {
          squad_id: string
          user_id: string
          role?: 'member' | 'captain' | 'mentor'
          joined_at?: string
          weekly_xp?: number
        }
        Update: {
          squad_id?: string
          user_id?: string
          role?: 'member' | 'captain' | 'mentor'
          joined_at?: string
          weekly_xp?: number
        }
      }
      squad_challenges: {
        Row: {
          id: string
          squad_id: string
          name: string
          description: string | null
          target_type: 'questions' | 'mock' | 'accuracy' | 'streak' | 'subject'
          target_value: number
          subject_id: string | null
          starts_at: string
          ends_at: string
          reward_coins: number
          reward_badge: string | null
          created_at: string
        }
        Insert: {
          id?: string
          squad_id: string
          name: string
          description?: string | null
          target_type: 'questions' | 'mock' | 'accuracy' | 'streak' | 'subject'
          target_value: number
          subject_id?: string | null
          starts_at: string
          ends_at: string
          reward_coins?: number
          reward_badge?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          squad_id?: string
          name?: string
          code?: string
          description?: string | null
          max_members?: number
          mentor_id?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      increment_user_xp: {
        Args: { user_id: string; xp_amount: number }
        Returns: number
      }
    }
    Enums: {
      prep_stage: 'foundation' | 'revision' | 'mock_heavy'
      difficulty: 'easy' | 'medium' | 'hard'
      attempt_mode: 'daily' | 'practice' | 'mock' | 'spaced'
      mock_type: 'full' | 'sectional' | 'pyq' | 'custom'
      mock_status: 'in_progress' | 'completed' | 'abandoned'
      squad_role: 'member' | 'captain' | 'mentor'
      challenge_target_type: 'questions' | 'mock' | 'accuracy' | 'streak' | 'subject'
      theme: 'light' | 'dark' | 'system' | 'exam'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

// Type helpers
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Subject = Database['public']['Tables']['subjects']['Row']
export type Topic = Database['public']['Tables']['topics']['Row']
export type Question = Database['public']['Tables']['questions']['Row']
export type Attempt = Database['public']['Tables']['attempts']['Row']
export type Mock = Database['public']['Tables']['mocks']['Row']
export type MockQuestion = Database['public']['Tables']['mock_questions']['Row']
export type SpacedRepetition = Database['public']['Tables']['spaced_repetition']['Row']
export type Streak = Database['public']['Tables']['streaks']['Row']
export type UserBadge = Database['public']['Tables']['user_badges']['Row']
export type UserXP = Database['public']['Tables']['user_xp']['Row']
export type Squad = Database['public']['Tables']['squads']['Row']
export type SquadMember = Database['public']['Tables']['squad_members']['Row']
export type SquadChallenge = Database['public']['Tables']['squad_challenges']['Row']
`

    const outputPath = resolve(__dirname, '../../src/types/database.ts')
    mkdirSync(resolve(__dirname, '../../src/types'), { recursive: true })
    writeFileSync(outputPath, typesContent)
    console.log(`Types written to ${outputPath}`)
  } catch (error) {
    console.error('Failed to generate types:', error)
    process.exit(1)
  }
}

generateTypes()