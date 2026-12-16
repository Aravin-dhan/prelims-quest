import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface RingProps {
  progress: number
  size?: number
  strokeWidth?: number
  color?: 'primary' | 'accent' | 'success' | 'warning' | 'danger'
  subject?: 'polity' | 'economy' | 'environment' | 'scitech' | 'history' | 'geography' | 'ca' | 'csat'
  showLabel?: boolean
  label?: string
  animate?: boolean
  className?: string
  thickness?: number
}

const subjectHex: Record<string, [string, string]> = {
  polity: ['#3B82F6', '#2563EB'],
  economy: ['#10B981', '#059669'],
  environment: ['#059669', '#047857'],
  scitech: ['#8B5CF6', '#7C3AED'],
  history: ['#F59E0B', '#D97706'],
  geography: ['#F97316', '#EA580C'],
  ca: ['#EC4899', '#DB2777'],
  csat: ['#64748B', '#475569'],
}

const colorHex: Record<string, [string, string]> = {
  primary: ['#3B82F6', '#1D4ED8'],
  accent: ['#FF9933', '#CC7700'],
  success: ['#10B981', '#059669'],
  warning: ['#F59E0B', '#D97706'],
  danger: ['#EF4444', '#DC2626'],
}

export const Ring = ({
  progress,
  size = 80,
  strokeWidth = 6,
  color = 'primary',
  subject,
  showLabel = true,
  label,
  animate = true,
  className,
}: RingProps) => {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - Math.max(0, Math.min(100, progress)) / 100)

  const gradientKey = subject ? `subject-${subject}` : `color-${color}`
  const [gradStart, gradEnd] = subject ? (subjectHex[subject] || colorHex.primary) : (colorHex[color] || colorHex.primary)

  return (
    <div className={cn('relative inline-flex flex-col items-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90 ring-progress" style={{ width: size, height: size }}>
        <defs>
          <linearGradient id={`ring-gradient-${gradientKey}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradStart} />
            <stop offset="100%" stopColor={gradEnd} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-primary)"
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#ring-gradient-${gradientKey})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={animate ? offset : circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
          }}
        />
      </svg>

      {showLabel && (
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          <span className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            {Math.round(progress)}%
          </span>
          {label && <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark mt-0.5">{label}</span>}
        </motion.div>
      )}
    </div>
  )
}