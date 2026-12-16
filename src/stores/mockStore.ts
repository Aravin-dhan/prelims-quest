import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { supabase, isSupabaseConfigured, saveLocalAttempt, saveLocalMock } from '@/lib/supabase/client'

export interface MockQuestionItem {
  id: string
  question_id: string
  question_order: number
  stem: string
  options: Array<{ id: string; text: string }>
  correctOption: string
  explanation: string
  eliminationTips?: string[]
  subject: string
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
}

interface MockState {
  sessionId: string | null
  mockName: string
  type: 'full' | 'sectional' | 'pyq' | 'custom' | 'daily' | null
  questions: MockQuestionItem[]
  currentIndex: number
  answers: Record<string, string>
  eliminatedOptions: Record<string, string[]>
  flaggedQuestions: string[]
  timeRemaining: number
  totalTime: number
  started: boolean
  completed: boolean
  paused: boolean
  results: {
    score: number
    correct: number
    wrong: number
    skipped: number
    negativeMarks: number
    subjectBreakdown: Record<string, { correct: number; total: number; time: number }>
  } | null

  startMock: (type: string, rawQuestions: any[], timeLimitSeconds: number, mockName?: string) => Promise<string>
  selectOption: (optionId: string) => void
  eliminateOption: (optionId: string) => void
  toggleFlag: () => void
  goToQuestion: (index: number) => void
  submitMock: () => Promise<void>
  pauseMock: () => void
  resumeMock: () => void
  resetMock: () => void
  tickTimer: () => void
}

export const useMockStore = create<MockState>()(
  persist(
    (set, get) => ({
      sessionId: null,
      mockName: 'Mock Test',
      type: null,
      questions: [],
      currentIndex: 0,
      answers: {},
      eliminatedOptions: {},
      flaggedQuestions: [],
      timeRemaining: 0,
      totalTime: 0,
      started: false,
      completed: false,
      paused: false,
      results: null,

      startMock: async (type, rawQuestions, timeLimitSeconds, mockName = 'Polity & Constitution Mock') => {
        const localId = `local-${Date.now()}`
        const normalized: MockQuestionItem[] = rawQuestions.map((q, index) => ({
          id: q.id,
          question_id: q.id,
          question_order: index,
          stem: q.stem,
          options: q.options,
          correctOption: q.correctOption || q.correct_option,
          explanation: q.explanation,
          eliminationTips: q.eliminationTips || q.elimination_tips || [],
          subject: q.subject || 'polity',
          topic: q.topic || 'Polity',
          difficulty: q.difficulty || 'medium',
        }))

        if (isSupabaseConfigured) {
          try {
            await supabase.from('mock_sessions').insert({
              type,
              name: mockName,
              total_questions: normalized.length,
              time_limit_minutes: Math.round(timeLimitSeconds / 60),
            })
          } catch {
            // Non-blocking
          }
        }

        set({
          sessionId: localId,
          mockName,
          type: type as any,
          questions: normalized,
          currentIndex: 0,
          answers: {},
          eliminatedOptions: {},
          flaggedQuestions: [],
          timeRemaining: timeLimitSeconds,
          totalTime: timeLimitSeconds,
          started: true,
          completed: false,
          paused: false,
          results: null,
        })

        return localId
      },

      selectOption: (optionId) => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => ({
          answers: { ...state.answers, [question.question_id]: optionId },
        }))
      },

      eliminateOption: (optionId) => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => {
          const currentEliminated = state.eliminatedOptions[question.question_id] || []
          if (currentEliminated.includes(optionId)) {
            return {
              eliminatedOptions: {
                ...state.eliminatedOptions,
                [question.question_id]: currentEliminated.filter((id) => id !== optionId),
              },
            }
          }
          return {
            eliminatedOptions: {
              ...state.eliminatedOptions,
              [question.question_id]: [...currentEliminated, optionId],
            },
          }
        })
      },

      toggleFlag: () => {
        const { currentIndex, questions } = get()
        const question = questions[currentIndex]
        if (!question) return

        set((state) => ({
          flaggedQuestions: state.flaggedQuestions.includes(question.question_id)
            ? state.flaggedQuestions.filter((id) => id !== question.question_id)
            : [...state.flaggedQuestions, question.question_id],
        }))
      },

      goToQuestion: (index) => {
        const { questions } = get()
        if (index >= 0 && index < questions.length) {
          set({ currentIndex: index })
        }
      },

      submitMock: async () => {
        const { sessionId, mockName, questions, answers, timeRemaining, totalTime, flaggedQuestions, eliminatedOptions } = get()
        if (!sessionId) return

        let correct = 0
        let wrong = 0
        let skipped = 0
        const subjectBreakdown: Record<string, { correct: number; total: number; time: number }> = {}
        const avgTimeSec = questions.length > 0 ? Math.max(1, (totalTime - timeRemaining) / questions.length) : 30

        for (const q of questions) {
          const userAnswer = answers[q.question_id]
          const isCorrect = userAnswer === q.correctOption

          if (!userAnswer) {
            skipped++
          } else if (isCorrect) {
            correct++
          } else {
            wrong++
          }

          if (!subjectBreakdown[q.subject]) {
            subjectBreakdown[q.subject] = { correct: 0, total: 0, time: 0 }
          }
          subjectBreakdown[q.subject].total++
          if (isCorrect) subjectBreakdown[q.subject].correct++
          subjectBreakdown[q.subject].time += avgTimeSec

          if (userAnswer) {
            saveLocalAttempt({
              question_id: q.question_id,
              selected_option: userAnswer,
              is_correct: isCorrect,
              time_taken_ms: Math.round(avgTimeSec * 1000),
              eliminated_options: eliminatedOptions[q.question_id] || [],
              flagged: flaggedQuestions.includes(q.question_id),
              mode: 'mock',
              created_at: new Date().toISOString(),
              subject: q.subject,
              topic: q.topic,
            })
          }
        }

        const score = Number((correct * 2 - wrong * 0.66).toFixed(2))
        const negativeMarks = Number((wrong * 0.66).toFixed(2))
        const total = correct + wrong + skipped
        const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0

        saveLocalMock({
          id: sessionId,
          name: mockName,
          date: new Date().toISOString().split('T')[0],
          score,
          maxScore: questions.length * 2,
          accuracy,
          correct,
          wrong,
          skipped,
          negativeMarks,
          type: mockName,
        })

        // Award XP
        const prevXp = parseInt(localStorage.getItem('prelimsquest_xp') || '0', 10)
        localStorage.setItem('prelimsquest_xp', String(prevXp + 200))

        set({
          completed: true,
          results: {
            score: Math.round(score),
            correct,
            wrong,
            skipped,
            negativeMarks,
            subjectBreakdown,
          },
        })
      },

      pauseMock: () => set({ paused: true }),
      resumeMock: () => set({ paused: false }),

      resetMock: () =>
        set({
          sessionId: null,
          mockName: 'Mock Test',
          type: null,
          questions: [],
          currentIndex: 0,
          answers: {},
          eliminatedOptions: {},
          flaggedQuestions: [],
          timeRemaining: 0,
          totalTime: 0,
          started: false,
          completed: false,
          paused: false,
          results: null,
        }),

      tickTimer: () => {
        const { timeRemaining, paused, completed } = get()
        if (!paused && !completed && timeRemaining > 0) {
          set({ timeRemaining: timeRemaining - 1 })
        }
      },
    }),
    {
      name: 'mock-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sessionId: state.sessionId,
        mockName: state.mockName,
        type: state.type,
        questions: state.questions,
        currentIndex: state.currentIndex,
        answers: state.answers,
        eliminatedOptions: state.eliminatedOptions,
        flaggedQuestions: state.flaggedQuestions,
        timeRemaining: state.timeRemaining,
        totalTime: state.totalTime,
        started: state.started,
        completed: state.completed,
        paused: state.paused,
        results: state.results,
      }),
    }
  )
)
