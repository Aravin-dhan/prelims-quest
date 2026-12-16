import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { supabase, isSupabaseConfigured, saveLocalAttempt } from '@/lib/supabase/client'

export interface QuizQuestion {
  id: string
  number?: number
  stem: string
  options: Array<{ id: string; text: string }>
  correctOption: string
  explanation: string
  eliminationTips?: string[]
  subject: string
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
  source?: string
}

function awardLocalXPAndStreak(xpDelta: number) {
  const prevXp = parseInt(localStorage.getItem('prelimsquest_xp') || '0', 10)
  localStorage.setItem('prelimsquest_xp', String(prevXp + xpDelta))

  const today = new Date().toISOString().split('T')[0]
  const rawStreak = JSON.parse(localStorage.getItem('prelimsquest_streak') || '{"current":0,"longest":0,"freezes":1,"lastDate":null}')
  if (rawStreak.lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    const nextCurrent = rawStreak.lastDate === yesterday ? rawStreak.current + 1 : 1
    const updated = {
      current: nextCurrent,
      longest: Math.max(rawStreak.longest || 0, nextCurrent),
      freezes: rawStreak.freezes ?? 1,
      lastDate: today,
    }
    localStorage.setItem('prelimsquest_streak', JSON.stringify(updated))
  }
}

interface QuizState {
  mode: 'daily' | 'practice' | 'spaced' | null
  questions: QuizQuestion[]
  currentIndex: number
  answers: Record<string, string>
  eliminatedOptions: Record<string, string[]>
  flaggedQuestions: string[]
  timeRemaining: number
  totalTime: number
  started: boolean
  completed: boolean
  showExplanation: boolean
  isCorrect: boolean
  sessionXP: number
  sessionCorrect: number
  sessionAttempted: number
  eliminationsUsed: number

  startQuiz: (mode: 'daily' | 'practice' | 'spaced', questions: QuizQuestion[], timeLimit?: number) => void
  selectOption: (optionId: string) => void
  eliminateOption: (optionId: string) => void
  toggleFlag: () => void
  submitAnswer: () => Promise<boolean>
  nextQuestion: () => void
  skipQuestion: () => void
  goToQuestion: (index: number) => void
  tickTimer: () => void
  resetQuiz: () => void
  setShowExplanation: (show: boolean, isCorrect: boolean) => void
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set, get) => ({
      mode: null,
      questions: [],
      currentIndex: 0,
      answers: {},
      eliminatedOptions: {},
      flaggedQuestions: [],
      timeRemaining: 0,
      totalTime: 0,
      started: false,
      completed: false,
      showExplanation: false,
      isCorrect: false,
      sessionXP: 0,
      sessionCorrect: 0,
      sessionAttempted: 0,
      eliminationsUsed: 0,

      startQuiz: (mode, questions, timeLimit = 720) => {
        set({
          mode,
          questions,
          currentIndex: 0,
          answers: {},
          eliminatedOptions: {},
          flaggedQuestions: [],
          timeRemaining: timeLimit,
          totalTime: timeLimit,
          started: true,
          completed: false,
          showExplanation: false,
          isCorrect: false,
          sessionXP: 0,
          sessionCorrect: 0,
          sessionAttempted: 0,
          eliminationsUsed: 0,
        })
      },

      selectOption: (optionId) => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => ({
          answers: { ...state.answers, [question.id]: optionId },
        }))
      },

      eliminateOption: (optionId) => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => {
          const currentEliminated = state.eliminatedOptions[question.id] || []
          if (currentEliminated.includes(optionId)) {
            return {
              eliminatedOptions: {
                ...state.eliminatedOptions,
                [question.id]: currentEliminated.filter((id) => id !== optionId),
              },
            }
          }
          return {
            eliminatedOptions: {
              ...state.eliminatedOptions,
              [question.id]: [...currentEliminated, optionId],
            },
            eliminationsUsed: state.eliminationsUsed + 1,
          }
        })
      },

      toggleFlag: () => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => ({
          flaggedQuestions: state.flaggedQuestions.includes(question.id)
            ? state.flaggedQuestions.filter((id) => id !== question.id)
            : [...state.flaggedQuestions, question.id],
        }))
      },

      submitAnswer: async () => {
        const { currentIndex, questions, answers, mode, timeRemaining, totalTime, sessionXP, sessionCorrect, sessionAttempted } = get()
        const question = questions[currentIndex]
        if (!question) return false

        const userAnswer = answers[question.id]
        const isCorrect = userAnswer === question.correctOption
        const timeTakenMs = Math.max(1000, (totalTime - timeRemaining) * 1000)
        const earnedXp = (isCorrect ? 10 : 0) + 2

        saveLocalAttempt({
          question_id: question.id,
          selected_option: userAnswer,
          is_correct: isCorrect,
          time_taken_ms: timeTakenMs,
          eliminated_options: get().eliminatedOptions[question.id] || [],
          flagged: get().flaggedQuestions.includes(question.id),
          mode: mode || 'practice',
          created_at: new Date().toISOString(),
          subject: question.subject,
          topic: question.topic,
        })

        awardLocalXPAndStreak(earnedXp)

        if (isSupabaseConfigured && mode) {
          try {
            await supabase.from('attempts').insert({
              question_id: question.id,
              selected_option: userAnswer,
              is_correct: isCorrect,
              time_taken_ms: timeTakenMs,
              eliminated_options: get().eliminatedOptions[question.id] || [],
              flagged: get().flaggedQuestions.includes(question.id),
              mode,
            })
          } catch {
            // Non-blocking remote sync
          }
        }

        set({
          showExplanation: true,
          isCorrect,
          sessionXP: sessionXP + earnedXp,
          sessionCorrect: sessionCorrect + (isCorrect ? 1 : 0),
          sessionAttempted: sessionAttempted + 1,
        })
        return isCorrect
      },

      nextQuestion: () => {
        const { currentIndex, questions } = get()
        if (currentIndex < questions.length - 1) {
          set({ currentIndex: currentIndex + 1, showExplanation: false })
        } else {
          set({ completed: true, showExplanation: false })
        }
      },

      skipQuestion: () => {
        const { currentIndex, questions } = get()
        if (currentIndex < questions.length - 1) {
          set({ currentIndex: currentIndex + 1, showExplanation: false })
        } else {
          set({ completed: true, showExplanation: false })
        }
      },

      goToQuestion: (index) => {
        const { questions } = get()
        if (index >= 0 && index < questions.length) {
          set({ currentIndex: index, showExplanation: false })
        }
      },

      tickTimer: () => {
        const { timeRemaining, started, completed, showExplanation } = get()
        if (started && !completed && !showExplanation && timeRemaining > 0) {
          set({ timeRemaining: timeRemaining - 1 })
        }
      },

      resetQuiz: () =>
        set({
          mode: null,
          questions: [],
          currentIndex: 0,
          answers: {},
          eliminatedOptions: {},
          flaggedQuestions: [],
          timeRemaining: 0,
          totalTime: 0,
          started: false,
          completed: false,
          showExplanation: false,
          isCorrect: false,
          sessionXP: 0,
          sessionCorrect: 0,
          sessionAttempted: 0,
          eliminationsUsed: 0,
        }),

      setShowExplanation: (show, isCorrect) => set({ showExplanation: show, isCorrect }),
    }),
    {
      name: 'quiz-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        mode: state.mode,
        questions: state.questions,
        currentIndex: state.currentIndex,
        answers: state.answers,
        eliminatedOptions: state.eliminatedOptions,
        flaggedQuestions: state.flaggedQuestions,
        timeRemaining: state.timeRemaining,
        totalTime: state.totalTime,
        started: state.started,
        completed: state.completed,
      }),
    }
  )
)
