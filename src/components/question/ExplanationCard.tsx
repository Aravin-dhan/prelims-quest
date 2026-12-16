import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Check, X, Lightbulb, Users } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

interface ExplanationCardProps {
  question: {
    id: string
    stem: string
    options: Array<{ id: string; text: string }>
    correctOption: string
    explanation: string
    eliminationTips?: string[]
    subject: string
    topic: string
  }
  selectedOption?: string
  isCorrect: boolean
  timeTaken: number
  communityStats?: {
    correctPercentage: number
    avgTime: number
  }
  onNext: () => void
  onReviewLater: () => void
  showElimination?: boolean
}

export const ExplanationCard = ({
  question,
  selectedOption,
  isCorrect,
  timeTaken,
  communityStats,
  onNext,
  onReviewLater,
  showElimination = true,
}: ExplanationCardProps) => {
  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000)
    const m = Math.floor(s / 60)
    return m > 0 ? `${m}m ${s % 60}s` : `${s}s`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      {/* Result Header */}
      <div className={cn(
        'flex items-center gap-3 p-4 rounded-2xl',
        isCorrect ? 'bg-success/10 border border-success/20' : 'bg-danger/10 border border-danger/20'
      )}>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', isCorrect ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger')}>
          {isCorrect ? <Check className="w-6 h-6" /> : <X className="w-6 h-6" />}
        </div>
        <div>
          <p className="font-semibold text-text-primary-light dark:text-text-primary-dark">
            {isCorrect ? 'Correct!' : 'Incorrect'}
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            {isCorrect ? 'Well done!' : 'The correct answer is ' + question.correctOption}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="xp" size="sm">+10 XP</Badge>
          <Badge variant={isCorrect ? 'success' : 'danger'} size="sm">
            {formatTime(timeTaken)}
          </Badge>
        </div>
      </div>

      {/* Explanation */}
      <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
        <h4 className="font-medium text-text-primary-light dark:text-text-primary-dark mb-2">Explanation</h4>
        <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
          {question.explanation}
        </p>
      </div>

      {/* Elimination Logic */}
      {showElimination && question.eliminationTips && question.eliminationTips.length > 0 && (
        <div className="p-4 rounded-2xl bg-accent/5 border border-accent/10">
          <div className="flex items-center gap-2 text-sm font-medium text-accent mb-3">
            <Lightbulb className="w-4 h-4" />
            <span>Elimination Logic</span>
          </div>
          <ul className="space-y-2">
            {question.eliminationTips.map((tip, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-2 text-body-sm text-text-secondary-light dark:text-text-secondary-dark"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                {tip}
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      {/* Community Stats */}
      {communityStats && (
        <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
          <div className="flex items-center gap-2 text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-3">
            <Users className="w-4 h-4" />
            <span>Community Stats</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 rounded-xl bg-border-light/50 dark:bg-border-dark/50">
              <div className="font-mono text-2xl font-bold text-accent">{communityStats.correctPercentage}%</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Got it right</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-border-light/50 dark:bg-border-dark/50">
              <div className="font-mono text-2xl font-bold text-accent">{Math.round(communityStats.avgTime / 1000)}s</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Avg time</div>
            </div>
          </div>
        </div>
      )}

      {/* Option Analysis */}
      <div className="p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark">
        <h4 className="font-medium text-text-primary-light dark:text-text-primary-dark mb-3">Option Analysis</h4>
        <div className="space-y-2">
          {question.options.map((option) => {
            const isSelected = selectedOption === option.id
            const isCorrectOption = option.id === question.correctOption
            const isWrongSelection = isSelected && !isCorrectOption

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl transition-colors',
                  isCorrectOption ? 'bg-success/10 border border-success/20' : '',
                  isWrongSelection ? 'bg-danger/10 border border-danger/20' : '',
                  (!isCorrectOption && !isWrongSelection) ? 'bg-border-light/50 dark:bg-border-dark/50' : ''
                )}
              >
                <div className={cn(
                  'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                  isCorrectOption ? 'border-success bg-success text-white' : '',
                  isWrongSelection ? 'border-danger bg-danger text-white' : '',
                  isSelected && !isCorrectOption && !isWrongSelection ? 'border-accent bg-accent text-primary-900' : '',
                  (!isCorrectOption && !isSelected) ? 'border-border-light dark:border-border-dark' : ''
                )}>
                  {isCorrectOption && <Check className="w-4 h-4" />}
                  {isWrongSelection && <X className="w-4 h-4" />}
                  {isSelected && !isCorrectOption && !isWrongSelection && <span className="text-xs font-bold">✓</span>}
                </div>
                <span className="flex-1 text-text-primary-light dark:text-text-primary-dark">{option.text}</span>
                {isCorrectOption && <Badge variant="success" size="sm">Correct</Badge>}
                {isWrongSelection && <Badge variant="danger" size="sm">Your Answer</Badge>}
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={onReviewLater}
          className="flex-1 py-3 rounded-xl border border-border-light dark:border-border-dark text-text-secondary-light dark:text-text-secondary-dark font-medium hover:bg-surface-hover transition-colors"
        >
          Review Later
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 rounded-xl bg-accent text-primary-900 font-semibold hover:bg-accent-hover transition-colors shadow-lg shadow-accent/30"
        >
          Next Question
        </button>
      </div>
    </motion.div>
  )
}