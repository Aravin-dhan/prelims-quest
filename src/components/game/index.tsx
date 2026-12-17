import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { BADGES } from '@/lib/game-engine'
import { Flame, Award, TrendingUp } from 'lucide-react'
import { calculateLevel } from '@/lib/game-engine'

interface XPBarProps {
  xp: number
  showLevel?: boolean
  showLabel?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
}

const labelSizes = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
}

export const XPBar = ({ xp, showLevel = true, showLabel = true, size = 'md', className }: XPBarProps) => {
  const { level, currentXP, nextLevelXP, progress } = calculateLevel(xp)
  const hasXP = xp > 0

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || showLevel) && (
        <div className="flex items-center justify-between mb-1.5">
          {showLabel && (
            <span className={cn('font-medium text-ui', labelSizes[size])}>
              {showLevel ? `Level ${level} • ` : ''}XP
            </span>
          )}
          {showLevel && (
            <motion.span
              className={cn('flex items-center gap-1 font-mono font-bold text-accent tabular-nums', labelSizes[size])}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <TrendingUp className="w-3 h-3" />
              {xp.toLocaleString()}
            </motion.span>
          )}
        </div>
      )}
      <div className={cn('xp-bar rounded-full overflow-hidden', sizeClasses[size])}>
        {hasXP ? (
          <motion.div
            className="xp-bar-fill h-full bg-gradient-to-r from-accent to-accent-hover rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : (
          // Empty track at 0 XP - just a subtle hint
          <div className="h-full w-1.5 bg-accent/20 rounded-full" />
        )}
      </div>
      <div className="flex justify-between mt-1 text-xs text-ink-muted dark:text-slate-ink-muted font-mono tabular-nums">
        <span>{currentXP.toLocaleString()} XP</span>
        <span>{nextLevelXP.toLocaleString()} XP to Level {level + 1}</span>
      </div>
    </div>
  )
}

interface StreakFireProps {
  streak: number
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  animated?: boolean
  className?: string
}

const streakSizes = {
  sm: 'w-6 h-6 text-sm',
  md: 'w-10 h-10 text-lg',
  lg: 'w-16 h-16 text-2xl',
}

export const StreakFire = ({ streak, size = 'md', showCount = true, animated = true, className }: StreakFireProps) => {
  const color = streak >= 100 ? 'text-pink-500' : streak >= 60 ? 'text-purple-500' : streak >= 30 ? 'text-red-500' : streak >= 7 ? 'text-amber-500' : 'text-accent'

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <motion.div
        className={cn('streak-flame flex items-center justify-center', streakSizes[size], color)}
        animate={animated ? { scale: [1, 1.1, 1], rotate: [-3, 3, -3] } : {}}
        transition={animated ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : {}}
      >
        <Flame className="w-full h-full" />
      </motion.div>
      {showCount && (
        <div className="flex flex-col">
          <span className={cn('font-mono font-bold text-heading-sm tabular-nums', color)}>{streak}</span>
          <span className="text-xs text-ink-muted dark:text-slate-ink-muted">Day Streak</span>
        </div>
      )}
    </div>
  )
}

interface LevelUpModalProps {
  isOpen: boolean
  onClose: () => void
  newLevel: number
  oldLevel: number
  rewards?: { xp?: number; badge?: string; coins?: number }
}

export const LevelUpModal = ({ isOpen, onClose, newLevel, rewards }: LevelUpModalProps) => {
  if (!isOpen) return null

  const levelNames = [
    '', 'Novice', 'Apprentice', 'Scholar', 'Adept', 'Expert',
    'Master', 'Grandmaster', 'Sage', 'Legend', 'Mythic'
  ]

  const levelName = levelNames[Math.min(newLevel, 10)] || `Level ${newLevel}`

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 50 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative w-full max-w-md bg-paper-card dark:bg-slate-card rounded-2xl shadow-modal overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-purple-500/20" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent)_0%,_transparent_70%)] opacity-30" />
          <div className="relative p-8 text-center">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-accent to-amber-500 shadow-lg shadow-accent/40 mb-4"
            >
              <Award className="w-12 h-12 text-white" />
            </motion.div>
            <motion.h2
              id="levelup-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-ui font-bold text-display-sm text-ink-primary dark:text-slate-ink-primary"
            >
              Level Up!
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-2 text-body-lg text-ink-secondary dark:text-slate-ink-secondary"
            >
              You reached <span className="font-bold text-accent">{levelName}</span> (Level {newLevel})
            </motion.p>
            {rewards && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex flex-col gap-3"
              >
                {rewards.xp && (
                  <div className="flex items-center justify-center gap-2 text-semantic-correct">
                    <TrendingUp className="w-5 h-5" />
                    <span>+{rewards.xp} XP Bonus</span>
                  </div>
                )}
                {rewards.badge && (
                  <div className="flex items-center justify-center gap-2 text-semantic-warning">
                    <Award className="w-5 h-5" />
                    <span>New Badge: {rewards.badge}</span>
                  </div>
                )}
                {rewards.coins && (
                  <div className="flex items-center justify-center gap-2 text-accent">
                    <span className="text-xl" role="img" aria-label="coin">🪙</span>
                    <span>+{rewards.coins} Coins</span>
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </div>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={onClose}
          className="w-full mx-6 mb-6 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-hover transition-colors"
        >
          Continue
        </motion.button>
      </motion.div>
    </motion.div>
  )
}

interface BadgeGalleryProps {
  earnedBadges: string[]
  className?: string
}

export const BadgeGallery = ({ earnedBadges, className }: BadgeGalleryProps) => {
  return (
    <div className={cn('grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3', className)}>
      {BADGES.map((badge: any) => {
        const isEarned = earnedBadges.includes(badge.id)
        const rarityColors: Record<string, string> = {
          common: 'border-gray-300 dark:border-gray-600',
          uncommon: 'border-semantic-correct/50',
          rare: 'border-accent/50',
          epic: 'border-purple-500/50',
          legendary: 'border-semantic-warning/50',
          mythic: 'border-pink-500/50',
        }

        return (
          <motion.div
            key={badge.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: Math.random() * 0.2 }}
            className={cn(
              'relative p-4 rounded-2xl border-2 transition-all duration-fast',
              isEarned
                ? `bg-gradient-to-br from-${rarityColors[badge.rarity].replace('border-', '').replace('/50', '/10')} to-transparent border-${rarityColors[badge.rarity]} shadow-lg`
                : 'bg-paper-card dark:bg-slate-card border-paper-border dark:border-slate-border opacity-50 grayscale'
            )}
            whileHover={isEarned ? { scale: 1.02, y: -2 } : {}}
          >
            <div className="text-3xl mb-2" role="img" aria-label={badge.icon}>{badge.icon}</div>
            <h4 className="font-semibold text-ink-primary dark:text-slate-ink-primary truncate">{badge.name}</h4>
            <p className="text-xs text-ink-secondary dark:text-slate-ink-secondary mt-1 line-clamp-2">{badge.description}</p>
            {!isEarned && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span className="text-sm font-medium text-white/80">Locked</span>
              </motion.div>
            )}
            {isEarned && (
              <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-semantic-correct flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}