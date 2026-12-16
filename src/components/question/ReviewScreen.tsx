import { useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Filter, Check, X, Flag, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { Card } from '@/components/ui/Card'

interface ReviewScreenProps {
  questions: Array<{
    id: string
    stem: string
    options: Array<{ id: string; text: string }>
    correctOption: string
    explanation: string
    eliminationTips?: string[]
    subject: string
    topic: string
    difficulty: 'easy' | 'medium' | 'hard'
  }>
  answers: Record<string, string>
  correctAnswers: Record<string, string>
  flaggedQuestions: string[]
  timeTaken: Record<string, number>
  onClose: () => void
  onRetryWrong: () => void
  onAddToSpacedRepetition: (questionIds: string[]) => void
}

const difficultyColors = {
  easy: 'bg-success/10 text-success border-success/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  hard: 'bg-danger/10 text-danger border-danger/20',
}

const difficultyLabels = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

export const ReviewScreen = ({
  questions,
  answers,
  correctAnswers,
  flaggedQuestions,
  timeTaken,
  onClose,
  onRetryWrong,
  onAddToSpacedRepetition,
}: ReviewScreenProps) => {
  const [filter, setFilter] = useState<'all' | 'correct' | 'incorrect' | 'flagged'>('all')
  const [currentIndex, setCurrentIndex] = useState(0)

  const filteredQuestions = questions.filter((q) => {
    const userAnswer = answers[q.id]
    const correctAnswer = correctAnswers[q.id]
    const isCorrect = userAnswer === correctAnswer
    const isFlagged = flaggedQuestions.includes(q.id)

    switch (filter) {
      case 'correct': return isCorrect
      case 'incorrect': return !isCorrect && userAnswer
      case 'flagged': return isFlagged
      default: return true
    }
  })

  const currentQuestion = filteredQuestions[currentIndex]

  const tabs = [
    { id: 'all', label: 'All', icon: null },
    { id: 'correct', label: 'Correct', icon: <Check className="w-4 h-4" /> },
    { id: 'incorrect', label: 'Incorrect', icon: <X className="w-4 h-4" /> },
    { id: 'flagged', label: 'Flagged', icon: <Flag className="w-4 h-4" /> },
  ]

  if (!currentQuestion) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-16 h-16 rounded-2xl bg-border-light dark:bg-border-dark flex items-center justify-center mb-4"
        >
          <Filter className="w-8 h-8 text-text-muted-light dark:text-text-muted-dark" />
        </motion.div>
        <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark mb-2">No questions match this filter</h3>
        <p className="text-text-secondary-light dark:text-text-secondary-dark">Try a different filter or go back</p>
      </div>
    )
  }

  const userAnswer = answers[currentQuestion.id]
  const correctAnswer = correctAnswers[currentQuestion.id]
  const isCorrect = userAnswer === correctAnswer
  const isAnswered = !!userAnswer
  const isFlagged = flaggedQuestions.includes(currentQuestion.id)
  const timeSpent = timeTaken[currentQuestion.id] || 0

  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000)
    const m = Math.floor(s / 60)
    return m > 0 ? `${m}m ${s % 60}s` : `${s}s`
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-surface-hover transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark">
              Review Answers
            </h2>
            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
              Question {currentIndex + 1} of {filteredQuestions.length}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isCorrect ? 'success' : isAnswered ? 'danger' : 'warning'} size="sm">
            {isCorrect ? 'Correct' : isAnswered ? 'Incorrect' : 'Skipped'}
          </Badge>
          {isFlagged && <Badge variant="warning" size="sm">Flagged</Badge>}
        </div>
      </div>

      {/* Filter Tabs */}
      <Tabs tabs={tabs} activeTab={filter} onChange={(id) => setFilter(id as typeof filter)} variant="pills" className="mb-4" />

      {/* Question Card */}
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="flex-1 overflow-y-auto"
      >
        <Card className="mb-4">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', difficultyColors[currentQuestion.difficulty])}>
              {difficultyLabels[currentQuestion.difficulty]}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
              {currentQuestion.subject}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs text-text-secondary-light dark:text-text-secondary-dark bg-border-light dark:bg-border-dark">
              {currentQuestion.topic}
            </span>
          </div>
          <p className="text-body-lg text-text-primary-light dark:text-text-primary-dark leading-relaxed mb-4">
            {currentQuestion.stem}
          </p>

          {/* Options */}
          <div className="space-y-2">
            {currentQuestion.options.map((option) => {
              const isUserAnswer = userAnswer === option.id
              const isCorrectOption = option.id === correctAnswer

              return (
                <motion.div
                  key={option.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className={cn(
                    'flex items-center gap-3 p-3 rounded-xl transition-colors',
                    isCorrectOption ? 'bg-success/10 border border-success/20' : '',
                    isUserAnswer && !isCorrectOption ? 'bg-danger/10 border border-danger/20' : '',
                    (!isCorrectOption && !isUserAnswer) ? 'bg-border-light/50 dark:bg-border-dark/50' : ''
                  )}
                >
                  <div className={cn(
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                    isCorrectOption ? 'border-success bg-success text-white' : '',
                    isUserAnswer && !isCorrectOption ? 'border-danger bg-danger text-white' : '',
                    isUserAnswer && isCorrectOption ? 'border-success bg-success text-white' : '',
                    (!isCorrectOption && !isUserAnswer) ? 'border-border-light dark:border-border-dark' : ''
                  )}>
                    {isCorrectOption && <Check className="w-4 h-4" />}
                    {isUserAnswer && !isCorrectOption && <X className="w-4 h-4" />}
                    {isUserAnswer && isCorrectOption && <Check className="w-4 h-4" />}
                  </div>
                  <span className="flex-1 text-text-primary-light dark:text-text-primary-dark">{option.text}</span>
                  {isCorrectOption && <Badge variant="success" size="sm">Correct</Badge>}
                  {isUserAnswer && !isCorrectOption && <Badge variant="danger" size="sm">Your Answer</Badge>}
                  {isUserAnswer && isCorrectOption && <Badge variant="success" size="sm">Your Answer</Badge>}
                </motion.div>
              )
            })}
          </div>
        </Card>

        {/* Explanation */}
        <Card className="mb-4">
          <div className="flex items-center gap-2 text-sm font-medium text-accent mb-3">
            <span className="w-4 h-4" role="img" aria-label="lightbulb">💡</span>
            <span>Explanation</span>
          </div>
          <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
            {currentQuestion.explanation}
          </p>

          {currentQuestion.eliminationTips && currentQuestion.eliminationTips.length > 0 && (
            <div className="mt-4 p-3 rounded-xl bg-accent/5 border border-accent/10">
              <div className="flex items-center gap-2 text-sm font-medium text-accent mb-2">
                <span className="w-4 h-4" role="img" aria-label="lightbulb">💡</span>
                <span>Elimination Logic</span>
              </div>
              <ul className="space-y-1 text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                {currentQuestion.eliminationTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Stats */}
        <Card>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="p-3 rounded-xl bg-border-light/50 dark:bg-border-dark/50">
              <div className="font-mono text-xl font-bold text-accent">{formatTime(timeSpent)}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Time Spent</div>
            </div>
            <div className="p-3 rounded-xl bg-border-light/50 dark:bg-border-dark/50">
              <div className="font-mono text-xl font-bold text-accent">{currentIndex + 1}/{filteredQuestions.length}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Position</div>
            </div>
            <div className="p-3 rounded-xl bg-border-light/50 dark:bg-border-dark/50">
              <div className="font-mono text-xl font-bold text-accent">{currentQuestion.difficulty}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Difficulty</div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-border-dark">
        <Button variant="secondary" onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0}>
          <ChevronLeft className="w-4 h-4" />
          <span>Previous</span>
        </Button>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => onAddToSpacedRepetition([currentQuestion.id])} size="sm">
            Add to Review
          </Button>
          {filter === 'incorrect' && (
            <Button variant="danger" onClick={onRetryWrong} size="sm">
              Retry Wrong
            </Button>
          )}
        </div>

        <Button variant="secondary" onClick={() => setCurrentIndex(Math.min(filteredQuestions.length - 1, currentIndex + 1))} disabled={currentIndex === filteredQuestions.length - 1}>
          <span>Next</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}