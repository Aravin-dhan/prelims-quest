import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Flag, Check, X, Lightbulb, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Ring } from '@/components/ui/Ring'
import { Tooltip } from '@/components/ui/Tooltip'
import { soundEngine } from '@/lib/sound-engine'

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
  easy: 'bg-semantic-correct/10 text-semantic-correct border-semantic-correct/20',
  medium: 'bg-semantic-warning/10 text-semantic-warning border-semantic-warning/20',
  hard: 'bg-semantic-wrong/10 text-semantic-wrong border-semantic-wrong/20',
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

  const handleSelect = (optionId: string) => {
    if (!disabled && !showExplanation) {
      soundEngine.play('select')
      soundEngine.triggerHaptic('selection')
      onSelectOption(optionId)
    }
  }

  const handleEliminate = (optionId: string) => {
    if (!disabled && !showExplanation) {
      soundEngine.play('eliminate')
      soundEngine.triggerHaptic('light')
      onEliminateOption(optionId)
    }
  }

  const handleFlag = () => {
    soundEngine.play('flag')
    soundEngine.triggerHaptic('light')
    onFlag()
  }

  const handleSubmit = () => {
    if (!disabled && selectedOption) {
      soundEngine.play(isCorrect ? 'correct' : 'wrong')
      soundEngine.triggerHaptic(isCorrect ? 'success' : 'error')
      onSubmit()
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-body text-ink-muted dark:text-slate-ink-muted tabular-nums">
            Q.{questionNumber}/{totalQuestions}
          </span>
          <div className="flex items-center gap-2">
            <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium text-ui', difficultyColors[question.difficulty])}>
              {difficultyLabels[question.difficulty]}
            </span>
            {question.year && (
              <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-paper-border dark:bg-slate-border text-ink-secondary dark:text-slate-ink-secondary text-ui">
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
          <div className={cn('font-mono text-lg tabular-nums', isDanger ? 'text-semantic-wrong animate-pulse' : isWarning ? 'text-semantic-warning' : 'text-ink-primary dark:text-slate-ink-primary')}>
            {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Subject/Topic tags */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="px-3 py-1 rounded-full bg-accent-light dark:bg-accent/10 text-accent text-sm font-medium text-ui">
          {question.subject}
        </span>
        <span className="px-3 py-1 rounded-full bg-paper-border dark:bg-slate-border text-ink-secondary dark:text-slate-ink-secondary text-sm text-ui">
          {question.topic}
        </span>
      </div>

      {/* Question Stem */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <p className="text-body-lg text-ink-primary dark:text-slate-ink-primary leading-relaxed text-editorial">
          {question.stem}
        </p>
      </motion.div>

      {/* Options */}
      <div className="flex-1 overflow-y-auto space-y-2 mb-4">
        {question.options.map((option, idx) => (
          <OptionRow
            key={option.id}
            option={option}
            optionIndex={idx}
            isSelected={selectedOption === option.id}
            isEliminated={eliminatedOptions.includes(option.id)}
            isCorrect={showExplanation && option.id === question.correctOption}
            isIncorrect={showExplanation && selectedOption === option.id && selectedOption !== question.correctOption}
            onSelect={() => handleSelect(option.id)}
            onEliminate={() => handleEliminate(option.id)}
            disabled={disabled || showExplanation}
          />
        ))}
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-paper-border dark:border-slate-border">
        <div className="flex items-center gap-2">
          <Tooltip content="Flag for review" position="top">
            <button
              onClick={handleFlag}
              disabled={disabled}
              className={cn(
                'p-2 rounded-xl transition-colors',
                flagged ? 'bg-semantic-warning/10 text-semantic-warning' : 'text-ink-muted dark:text-slate-ink-muted hover:bg-paper-elevated dark:hover:bg-slate-elevated'
              )}
              aria-label={flagged ? 'Unflag' : 'Flag for review'}
              aria-pressed={flagged}
            >
              <Flag className={cn('w-5 h-5', flagged && 'fill-current')} />
            </button>
          </Tooltip>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onSkip} disabled={disabled}>
            <X className="w-4 h-4" />
            <span className="text-ui">Skip</span>
          </Button>
          <Button
            variant="primary"
            size="lg"
            onClick={handleSubmit}
            disabled={disabled || !selectedOption}
            fullWidth={false}
            sound="select"
            haptic="medium"
          >
            <Check className="w-4 h-4" />
            <span className="text-ui">Submit</span>
          </Button>
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            className="mt-4 p-4 rounded-2xl bg-paper-card dark:bg-slate-card border border-paper-border dark:border-slate-border animate-feedback-enter"
          >
            <div className="flex items-start gap-3">
              <div className={cn(
                'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
                isCorrect ? 'bg-semantic-correct/10 text-semantic-correct' : 'bg-semantic-wrong/10 text-semantic-wrong'
              )}>
                {isCorrect ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <p className="font-medium text-ink-primary dark:text-slate-ink-primary mb-2 text-ui">
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </p>
                <p className="text-body-sm text-ink-secondary dark:text-slate-ink-secondary mb-3 text-editorial">
                  {question.explanation}
                </p>
                {question.eliminationTips && question.eliminationTips.length > 0 && (
                  <div className="mt-3 p-3 rounded-xl bg-accent-light dark:bg-accent/10 border border-accent/20">
                    <div className="flex items-center gap-2 text-sm font-medium text-accent mb-2 text-ui">
                      <Lightbulb className="w-4 h-4" />
                      <span>Elimination Logic</span>
                    </div>
                    <ul className="space-y-1 text-body-sm text-ink-secondary dark:text-slate-ink-secondary text-editorial">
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
  optionIndex: number
  isSelected: boolean
  isEliminated: boolean
  isCorrect: boolean
  isIncorrect: boolean
  onSelect: () => void
  onEliminate: () => void
  disabled: boolean
}

const OptionRow = ({ option, optionIndex, isSelected, isEliminated, isCorrect, isIncorrect, onSelect, onEliminate, disabled }: OptionRowProps) => {
  const keycapLabels = ['A', 'B', 'C', 'D', 'E', 'F']

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: optionIndex * 0.05 }}
      className="flex items-stretch gap-2"
    >
      <motion.button
        onClick={onSelect}
        disabled={disabled}
        className={cn(
          'option-row relative flex-1 flex items-center gap-3 p-4 rounded-xl transition-all duration-fast min-h-[52px] text-left',
          isSelected && 'option-row-selected',
          isCorrect && 'option-row-correct',
          isIncorrect && 'option-row-incorrect',
          isEliminated && 'option-row-eliminated'
        )}
        whileTap={{ scale: 0.99 }}
      >
        <div className={cn(
          'w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-fast text-ui font-bold',
          isSelected ? 'border-accent bg-accent text-white' : 'border-paper-border dark:border-slate-border text-ink-secondary dark:text-slate-ink-secondary',
          isCorrect ? 'border-semantic-correct bg-semantic-correct text-white' : '',
          isIncorrect ? 'border-semantic-wrong bg-semantic-wrong text-white' : ''
        )}>
          {isSelected && !isCorrect && !isIncorrect && <span className="w-2 h-2 rounded-full bg-white" />}
          {isCorrect && <Check className="w-4 h-4" />}
          {isIncorrect && <X className="w-4 h-4" />}
          {!isSelected && !isCorrect && !isIncorrect && <span>{keycapLabels[optionIndex]}</span>}
        </div>
        <span className="flex-1 text-ink-primary dark:text-slate-ink-primary text-editorial">{option.text}</span>
        {isEliminated && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-xs font-medium text-ink-muted dark:text-slate-ink-muted px-2 py-0.5 rounded-full bg-paper-border dark:bg-slate-border"
          >
            Eliminated
          </motion.span>
        )}
      </motion.button>
      <button
        onClick={(e) => { e.stopPropagation(); onEliminate() }}
        disabled={disabled || isSelected || isCorrect || isIncorrect}
        className="p-2 rounded-lg hover:bg-paper-elevated dark:hover:bg-slate-elevated transition-colors opacity-0 group-hover:opacity-100 flex-shrink-0 self-center"
        aria-label={`Eliminate option ${keycapLabels[optionIndex]}`}
      >
        <Scissors className="w-4 h-4 text-ink-muted dark:text-slate-ink-muted" />
      </button>
    </motion.div>
  )
}