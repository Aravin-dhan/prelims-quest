import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Flag, Trash2, Check, X, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Ring } from '@/components/ui/Ring'
import { Tooltip } from '@/components/ui/Tooltip'

interface QuestionCardProps {
  question: {
    id: string
    stem: string
    options: Array<{ id: string; text: string }>
    correctOption: string
    explanation: string
    eliminationTips?: string[]
    subject: string
    topic: string
    difficulty: 'easy' | 'medium' | 'hard'
    year?: number
  }
  questionNumber: number
  totalQuestions: number
  timeRemaining: number
  totalTime: number
  selectedOption?: string
  eliminatedOptions?: string[]
  flagged?: boolean
  onSelectOption: (optionId: string) => void
  onEliminateOption: (optionId: string) => void
  onFlag: () => void
  onSubmit: () => void
  onSkip: () => void
  disabled?: boolean
  showExplanation?: boolean
  isCorrect?: boolean
}

const difficultyColors = {
  easy: 'bg-success/10 text-success border-success/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  hard: 'bg-danger/10 text-danger border-danger/20',
}

const difficultyLabels = { easy: 'Easy', medium: 'Medium', hard: 'Hard' }

export const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  timeRemaining,
  totalTime,
  selectedOption,
  eliminatedOptions = [],
  flagged = false,
  onSelectOption,
  onEliminateOption,
  onFlag,
  onSubmit,
  onSkip,
  disabled = false,
  showExplanation = false,
  isCorrect,
}: QuestionCardProps) => {
  const progress = ((totalTime - timeRemaining) / totalTime) * 100
  const isWarning = timeRemaining < totalTime * 0.2
  const isDanger = timeRemaining < totalTime * 0.1

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-body text-text-muted-light dark:text-text-muted-dark">
            Q.{questionNumber}/{totalQuestions}
          </span>
          <div className="flex items-center gap-2">
            <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', difficultyColors[question.difficulty])}>
              {difficultyLabels[question.difficulty]}
            </span>
            {question.year && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-border-light dark:bg-border-dark text-text-secondary-light dark:text-text-secondary-dark">
                {question.year}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Tooltip content={`${Math.round(progress)}% complete`} position="top">
            <Ring
              progress={progress}
              size={44}
              strokeWidth={3}
              color="accent"
              showLabel={false}
              animate={false}
            />
          </Tooltip>
          <div className={cn('font-mono text-lg tabular-nums', isDanger ? 'text-danger animate-pulse' : isWarning ? 'text-warning' : 'text-text-primary-light dark:text-text-primary-dark')}>
            {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Subject/Topic tags */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
          {question.subject}
        </span>
        <span className="px-3 py-1 rounded-full bg-border-light dark:bg-border-dark text-text-secondary-light dark:text-text-secondary-dark text-sm">
          {question.topic}
        </span>
      </div>

      {/* Question Stem */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <p className="text-body-lg text-text-primary-light dark:text-text-primary-dark leading-relaxed">
          {question.stem}
        </p>
      </motion.div>

      {/* Options */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {question.options.map((option) => (
          <OptionRow
            key={option.id}
            option={option}
            isSelected={selectedOption === option.id}
            isEliminated={eliminatedOptions.includes(option.id)}
            isCorrect={showExplanation && option.id === question.correctOption}
            isIncorrect={showExplanation && selectedOption === option.id && selectedOption !== question.correctOption}
            onSelect={() => !disabled && onSelectOption(option.id)}
            onEliminate={() => !disabled && onEliminateOption(option.id)}
            disabled={disabled || showExplanation}
          />
        ))}
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-border-light dark:border-border-dark">
        <div className="flex items-center gap-2">
          <Tooltip content="Flag for review" position="top">
            <button
              onClick={onFlag}
              disabled={disabled}
              className={cn(
                'p-2 rounded-xl transition-colors',
                flagged ? 'bg-warning/10 text-warning' : 'text-text-muted-light dark:text-text-muted-dark hover:bg-surface-hover'
              )}
              aria-label={flagged ? 'Unflag' : 'Flag for review'}
              aria-pressed={flagged}
            >
              <Flag className={cn('w-5 h-5', flagged && 'fill-current')} />
            </button>
          </Tooltip>
          <Tooltip content="Eliminate option" position="top">
            <button
              onClick={() => {}}
              disabled={disabled}
              className="p-2 rounded-xl text-text-muted-light dark:text-text-muted-dark hover:bg-surface-hover transition-colors"
              aria-label="Eliminate mode"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </Tooltip>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onSkip} disabled={disabled}>
            <X className="w-4 h-4" />
            <span>Skip</span>
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={onSubmit}
            disabled={disabled || !selectedOption}
            fullWidth={false}
          >
            <Check className="w-4 h-4" />
            <span>Submit</span>
          </Button>
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 p-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark animate-slide-up"
          >
            <div className="flex items-start gap-3">
              <div className={cn(
                'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
                isCorrect ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
              )}>
                {isCorrect ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-text-primary-light dark:text-text-primary-dark mb-2">
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
                <p className="text-body-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">
                  {question.explanation}
                </p>
                {question.eliminationTips && question.eliminationTips.length > 0 && (
                  <div className="mt-3 p-3 rounded-xl bg-accent/5 border border-accent/10">
                    <div className="flex items-center gap-2 text-sm font-medium text-accent mb-2">
                      <Lightbulb className="w-4 h-4" />
                      <span>Elimination Logic</span>
                    </div>
                    <ul className="space-y-1 text-body-sm text-text-secondary-light dark:text-text-secondary-dark">
                      {question.eliminationTips.map((tip, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}

interface OptionRowProps {
  option: { id: string; text: string }
  isSelected: boolean
  isEliminated: boolean
  isCorrect: boolean
  isIncorrect: boolean
  onSelect: () => void
  onEliminate: () => void
  disabled: boolean
}

const OptionRow = ({ option, isSelected, isEliminated, isCorrect, isIncorrect, onSelect, onEliminate, disabled }: OptionRowProps) => {
  return (
    <motion.button
      onClick={onSelect}
      disabled={disabled}
      className={cn(
        'option-row relative flex items-center gap-3 p-4 rounded-xl transition-all duration-fast',
        isSelected && 'option-row-selected',
        isCorrect && 'option-row-correct',
        isIncorrect && 'option-row-incorrect',
        isEliminated && 'option-row-eliminated'
      )}
      whileTap={{ scale: 0.99 }}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.random() * 0.1 }}
    >
      <div className={cn(
        'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-fast',
        isSelected ? 'border-accent bg-accent' : 'border-border-light dark:border-border-dark',
        isCorrect ? 'border-success bg-success' : '',
        isIncorrect ? 'border-danger bg-danger' : ''
      )}>
        {isSelected && !isCorrect && !isIncorrect && <span className="w-2 h-2 rounded-full bg-primary-900" />}
        {isCorrect && <Check className="w-4 h-4 text-primary-900" />}
        {isIncorrect && <X className="w-4 h-4 text-white" />}
      </div>
      <span className="flex-1 text-text-primary-light dark:text-text-primary-dark">{option.text}</span>
      {isEliminated && (
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-xs font-medium text-text-muted-light dark:text-text-muted-dark px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/10"
        >
          Eliminated
        </motion.span>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); onEliminate() }}
        disabled={disabled || isSelected}
        className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
        aria-label={`Eliminate ${option.id}`}
      >
        <Trash2 className="w-4 h-4 text-text-muted-light dark:text-text-muted-dark" />
      </button>
    </motion.button>
  )
}