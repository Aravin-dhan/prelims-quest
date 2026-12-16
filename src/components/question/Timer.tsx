import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { AlertCircle } from 'lucide-react'
import { Ring } from '@/components/ui/Ring'

interface TimerProps {
  timeRemaining: number
  totalTime: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  paused?: boolean
  onWarning?: () => void
  onDanger?: () => void
  onTimeUp?: () => void
}

export const Timer = ({
  timeRemaining,
  totalTime,
  size = 'md',
  showLabel = true,
  paused = false,
}: TimerProps) => {
  const progress = ((totalTime - timeRemaining) / totalTime) * 100
  const isWarning = timeRemaining <= totalTime * 0.2 && timeRemaining > totalTime * 0.1
  const isDanger = timeRemaining <= totalTime * 0.1 && timeRemaining > 0
  const isTimeUp = timeRemaining <= 0

  const sizeClasses = {
    sm: { ring: 48, font: 'text-sm', icon: 'w-4 h-4' },
    md: { ring: 64, font: 'text-lg', icon: 'w-5 h-5' },
    lg: { ring: 88, font: 'text-xl', icon: 'w-6 h-6' },
  }

  const { ring, font } = sizeClasses[size]

  return (
    <div className="relative flex items-center justify-center">
      <Ring
        progress={100 - progress}
        size={ring}
        strokeWidth={4}
        color={isDanger ? 'danger' : isWarning ? 'warning' : 'accent'}
        showLabel={false}
        animate={!paused}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className={cn('font-mono tabular-nums font-bold', font, isDanger ? 'text-danger' : isWarning ? 'text-warning' : 'text-text-primary-light dark:text-text-primary-dark')}
          animate={isDanger ? { scale: [1, 1.05, 1] } : {}}
          transition={isDanger ? { duration: 0.5, repeat: Infinity } : {}}
        >
          {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
        </motion.span>
        {showLabel && (
          <span className="text-xs text-text-muted-light dark:text-text-muted-dark">
            {paused ? 'Paused' : 'Remaining'}
          </span>
        )}
      </div>

      {(isWarning || isDanger) && !paused && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute -top-2 -right-2"
        >
          <AlertCircle className={cn('w-5 h-5', isDanger ? 'text-danger' : 'text-warning')} />
        </motion.div>
      )}

      {isTimeUp && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full"
        >
          <motion.span
            className="font-mono text-lg font-bold text-danger"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            TIME'S UP
          </motion.span>
        </motion.div>
      )}
    </div>
  )
}

interface CircularTimerProps {
  timeRemaining: number
  totalTime: number
  size?: number
  strokeWidth?: number
  showTime?: boolean
  paused?: boolean
}

export const CircularTimer = ({
  timeRemaining,
  totalTime,
  size = 60,
  strokeWidth = 4,
  showTime = true,
  paused = false,
}: CircularTimerProps) => {
  const progress = ((totalTime - timeRemaining) / totalTime) * 100
  const isWarning = timeRemaining <= totalTime * 0.2 && timeRemaining > totalTime * 0.1
  const isDanger = timeRemaining <= totalTime * 0.1 && timeRemaining > 0

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <Ring
        progress={100 - progress}
        size={size}
        strokeWidth={strokeWidth}
        color={isDanger ? 'danger' : isWarning ? 'warning' : 'accent'}
        showLabel={false}
        animate={!paused}
      />
      {showTime && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-base font-bold text-text-primary-light dark:text-text-primary-dark">
            {Math.floor(timeRemaining / 60)}:{String(timeRemaining % 60).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  )
}