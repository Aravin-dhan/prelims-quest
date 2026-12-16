import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useQuizStore } from '@/stores/quizStore'
import { QuestionCard } from '@/components/question/QuestionCard'
import { ExplanationCard } from '@/components/question/ExplanationCard'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Confetti } from '@/components/game/Confetti'
import { supabaseHelpers } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

export function DailyQuiz() {
  const navigate = useNavigate()
  const {
    questions,
    currentIndex,
    answers,
    eliminatedOptions,
    flaggedQuestions,
    timeRemaining,
    totalTime,
    started,
    completed,
    showExplanation,
    isCorrect,
    sessionXP,
    sessionCorrect,
    sessionAttempted,
    eliminationsUsed,
    startQuiz,
    selectOption,
    eliminateOption,
    toggleFlag,
    submitAnswer,
    nextQuestion,
    skipQuestion,
    tickTimer,
    resetQuiz,
  } = useQuizStore()

  const [confettiTrigger, setConfettiTrigger] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!started && !loading) {
      loadDailyQuiz()
    }
  }, [])

  useEffect(() => {
    if (!started || completed || showExplanation) return
    const timer = setInterval(() => {
      tickTimer()
    }, 1000)
    return () => clearInterval(timer)
  }, [started, completed, showExplanation, tickTimer])

  const loadDailyQuiz = async () => {
    setLoading(true)
    const today = new Date().toISOString().split('T')[0]
    const { data: dailyQs } = await supabaseHelpers.getDailyQuestions(today, 10)
    if (dailyQs && dailyQs.length > 0) {
      startQuiz('daily', dailyQs, 720)
    }
    setLoading(false)
  }

  const handleSubmit = async () => {
    const correct = await submitAnswer()
    if (correct) {
      setConfettiTrigger((c) => c + 1)
    }
  }

  const handleNext = () => {
    nextQuestion()
  }

  if (loading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!started || questions.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto text-center py-12"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-10 h-10 text-primary-900" />
        </div>
        <h1 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark mb-3">
          Daily Quiz
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mb-8">
          10 Polity & Constitution questions • 12 minutes • Fresh every day
        </p>
        <Button variant="primary" size="xl" onClick={loadDailyQuiz} fullWidth iconLeft={<BookOpen className="w-5 h-5" />}>
          Start Daily Quiz
        </Button>
      </motion.div>
    )
  }

  if (completed) {
    const accuracy = sessionAttempted > 0 ? Math.round((sessionCorrect / sessionAttempted) * 100) : 0
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <Confetti trigger={confettiTrigger + 1} count={70} />
        <Card className="mb-6">
          <div className="text-center py-8 px-4">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-success to-green-600 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎉</span>
            </div>
            <h2 className="font-display font-bold text-heading-lg text-text-primary-light dark:text-text-primary-dark mb-2">
              Quiz Complete!
            </h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mb-6">
              You scored {sessionCorrect}/{sessionAttempted} with {sessionXP} XP earned
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <Badge variant="xp">+{sessionXP} XP</Badge>
              <Badge variant={accuracy >= 70 ? 'success' : 'default'}>{accuracy}% Accuracy</Badge>
              <Badge variant="outline">{eliminationsUsed} Eliminations</Badge>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="secondary" size="lg" onClick={() => navigate('/')} fullWidth>
                Back to Dashboard
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={async () => {
                  resetQuiz()
                  const { data } = await supabaseHelpers.getRandomQuestions('polity', 10)
                  if (data) startQuiz('practice', data, 720)
                }}
                fullWidth
              >
                Practice 10 More
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    )
  }

  const currentQuestion = questions[currentIndex]

  return (
    <div className="max-w-3xl mx-auto">
      <Confetti trigger={confettiTrigger} count={50} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-4"
      >
        <button onClick={() => navigate('/')} className="p-2 rounded-xl hover:bg-surface-hover transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <span className="font-mono text-body text-text-muted-light dark:text-text-muted-dark">
            Q.{currentIndex + 1}/{questions.length}
          </span>
          <Badge variant="xp" size="sm">+{sessionXP} XP</Badge>
        </div>
      </motion.div>

      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        timeRemaining={timeRemaining}
        totalTime={totalTime}
        selectedOption={answers[currentQuestion.id]}
        eliminatedOptions={eliminatedOptions[currentQuestion.id] || []}
        flagged={flaggedQuestions.includes(currentQuestion.id)}
        onSelectOption={selectOption}
        onEliminateOption={eliminateOption}
        onFlag={toggleFlag}
        onSubmit={handleSubmit}
        onSkip={skipQuestion}
        disabled={showExplanation}
        showExplanation={showExplanation}
        isCorrect={isCorrect}
      />

      {showExplanation && (
        <div className="mt-4">
          <ExplanationCard
            question={currentQuestion}
            selectedOption={answers[currentQuestion.id]}
            isCorrect={isCorrect}
            timeTaken={Math.max(1000, (totalTime - timeRemaining) * 1000)}
            onNext={handleNext}
            onReviewLater={() => {
              if (!flaggedQuestions.includes(currentQuestion.id)) toggleFlag()
              handleNext()
            }}
          />
        </div>
      )}

      {/* Progress dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 flex items-center justify-center gap-1.5 flex-wrap"
      >
        {questions.map((q, i) => (
          <div
            key={q.id}
            className={cn(
              'w-2.5 h-2.5 rounded-full transition-colors',
              i === currentIndex ? 'bg-accent scale-125' : answers[q.id] ? 'bg-success' : 'bg-border-light dark:bg-border-dark',
              flaggedQuestions.includes(q.id) && 'ring-2 ring-warning'
            )}
          />
        ))}
      </motion.div>
    </div>
  )
}
