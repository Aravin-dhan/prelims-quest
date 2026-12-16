import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Flag, Pause, Play, Check, X, Grid } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useMockStore } from '@/stores/mockStore'
import { QuestionCard } from '@/components/question/QuestionCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

export function MockActive() {
  const navigate = useNavigate()
  const { id } = useParams()
  const {
    sessionId,
    questions,
    currentIndex,
    answers,
    eliminatedOptions,
    flaggedQuestions,
    timeRemaining,
    totalTime,
    started,
    completed,
    paused,
    selectOption,
    eliminateOption,
    toggleFlag,
    goToQuestion,
    submitMock,
    pauseMock,
    resumeMock,
    tickTimer,
  } = useMockStore()

  const [showNavigator, setShowNavigator] = useState(false)

  useEffect(() => {
    if (!started || !sessionId) {
      navigate('/mock')
    }
  }, [started, sessionId, navigate])

  useEffect(() => {
    if (!started || paused || completed) return
    const timer = setInterval(() => {
      tickTimer()
    }, 1000)
    return () => clearInterval(timer)
  }, [started, paused, completed, tickTimer])

  const handleSubmit = async () => {
    await submitMock()
    navigate(`/mock/${id}/results`)
  }

  const handlePause = () => {
    if (paused) resumeMock()
    else pauseMock()
  }

  if (!started || !questions.length) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex + 1) / questions.length) * 100

  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between gap-4 mb-4"
      >
        <button onClick={() => navigate('/mock')} className="p-2 rounded-xl hover:bg-surface-hover transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 h-2 bg-border-light dark:bg-border-dark rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent to-accent-hover rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" size="sm">Q.{currentIndex + 1}/{questions.length}</Badge>
          <Button variant="ghost" size="sm" onClick={handlePause} iconLeft={paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button variant="primary" size="sm" onClick={handleSubmit}>
            Finish Test
          </Button>
        </div>
      </motion.div>

      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        timeRemaining={timeRemaining}
        totalTime={totalTime}
        selectedOption={answers[currentQuestion.question_id]}
        eliminatedOptions={eliminatedOptions[currentQuestion.question_id] || []}
        flagged={flaggedQuestions.includes(currentQuestion.question_id)}
        onSelectOption={selectOption}
        onEliminateOption={eliminateOption}
        onFlag={toggleFlag}
        onSubmit={() => {
          if (currentIndex < questions.length - 1) {
            goToQuestion(currentIndex + 1)
          } else {
            handleSubmit()
          }
        }}
        onSkip={() => goToQuestion(Math.min(questions.length - 1, currentIndex + 1))}
        disabled={paused}
        showExplanation={false}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 flex justify-center gap-3"
      >
        <Button variant="secondary" onClick={() => goToQuestion(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0}>
          Previous
        </Button>
        <Button variant="outline" onClick={() => setShowNavigator(true)} iconLeft={<Grid className="w-4 h-4" />}>
          Navigator ({Object.keys(answers).length}/{questions.length})
        </Button>
        <Button variant="secondary" onClick={() => goToQuestion(Math.min(questions.length - 1, currentIndex + 1))} disabled={currentIndex === questions.length - 1}>
          Next
        </Button>
      </motion.div>

      {showNavigator && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end bg-black/50"
          onClick={() => setShowNavigator(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-full bg-surface-light dark:bg-surface-dark rounded-t-2xl shadow-modal max-h-[80vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-border-light dark:border-border-dark flex items-center justify-between">
              <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Question Navigator</h3>
              <button onClick={() => setShowNavigator(false)} className="p-2 rounded-xl hover:bg-surface-hover">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {questions.map((q, i) => {
                  const userAnswer = answers[q.question_id]
                  const isFlagged = flaggedQuestions.includes(q.question_id)
                  const isCurrent = i === currentIndex
                  const isAnswered = !!userAnswer

                  return (
                    <button
                      key={q.question_id}
                      onClick={() => {
                        goToQuestion(i)
                        setShowNavigator(false)
                      }}
                      className={cn(
                        'mock-nav-btn flex items-center justify-center gap-1 text-xs font-medium transition-all h-10 rounded-lg',
                        isCurrent ? 'mock-nav-btn-current' : isFlagged ? 'mock-nav-btn-flagged' : isAnswered ? 'mock-nav-btn-answered' : 'mock-nav-btn-visited'
                      )}
                    >
                      <span>{i + 1}</span>
                      {isFlagged && <Flag className="w-3 h-3" />}
                      {isAnswered && !isFlagged && <Check className="w-3 h-3" />}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
