import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Timer, Flame, Award, TrendingUp, AlertTriangle, Zap, Clock } from 'lucide-react'
import { useQuizStore } from '@/stores/quizStore'
import { useMockStore } from '@/stores/mockStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Ring } from '@/components/ui/Ring'
import { Badge } from '@/components/ui/Badge'
import { XPBar } from '@/components/game'
import { supabaseHelpers } from '@/lib/supabase/client'
import { calculateLevel, getSubjectIcon } from '@/lib/game-engine'

const subjectOrder = ['polity', 'economy', 'environment', 'scitech', 'history', 'geography', 'ca']

const STREAK_KEY = 'prelimsquest_streak'
const XP_KEY = 'prelimsquest_xp'
const BADGES_KEY = 'prelimsquest_badges'

export function Dashboard() {
  const navigate = useNavigate()
  const { sessionId: activeMockId, started: mockStarted, completed: mockCompleted } = useMockStore()
  const [mastery, setMastery] = useState<Record<string, number>>({})
  const [weaknesses, setWeaknesses] = useState<Array<{ subject: string; topic: string; accuracy: number }>>([])
  const [streak, setStreak] = useState({ current: 0, longest: 0, freezes: 1 })
  const [xp, setXp] = useState(0)
  const [badges, setBadges] = useState<string[]>([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const storedXp = parseInt(localStorage.getItem(XP_KEY) || '0', 10)
      const storedStreak = JSON.parse(localStorage.getItem(STREAK_KEY) || '{"current":0,"longest":0,"freezes":1}')
      const storedBadges = JSON.parse(localStorage.getItem(BADGES_KEY) || '[]')

      setXp(storedXp)
      setStreak(storedStreak)
      setBadges(storedBadges)

      const { attempts } = await supabaseHelpers.getUserStats()
      if (attempts && attempts.length > 0) {
        const subjectStats: Record<string, { correct: number; total: number }> = {}
        const topicStats: Record<string, { correct: number; total: number; subject: string }> = {}

        for (const attempt of attempts) {
          const subject = attempt.subject || 'polity'
          if (!subjectStats[subject]) subjectStats[subject] = { correct: 0, total: 0 }
          subjectStats[subject].total++
          if (attempt.is_correct) subjectStats[subject].correct++

          const topic = attempt.topic
          if (topic) {
            const key = `${subject}:${topic}`
            if (!topicStats[key]) topicStats[key] = { correct: 0, total: 0, subject }
            topicStats[key].total++
            if (attempt.is_correct) topicStats[key].correct++
          }
        }

        const newMastery: Record<string, number> = {}
        for (const [subject, stats] of Object.entries(subjectStats)) {
          newMastery[subject] = Math.round((stats.correct / stats.total) * 100)
        }
        setMastery(newMastery)

        const weak = Object.entries(topicStats)
          .filter(([, stats]) => stats.total >= 3)
          .map(([key, stats]) => {
            const [subject, topic] = key.split(':')
            return { subject, topic, accuracy: Math.round((stats.correct / stats.total) * 100) }
          })
          .sort((a, b) => a.accuracy - b.accuracy)
          .slice(0, 3)
        setWeaknesses(weak)
      }
    } catch (err) {
      console.error('Failed to load dashboard:', err)
    }
  }

  const handleDailyQuiz = async () => {
    const today = new Date().toISOString().split('T')[0]
    const { data: questions } = await supabaseHelpers.getDailyQuestions(today, 10)
    if (questions && questions.length > 0) {
      useQuizStore.getState().startQuiz('daily', questions, 720)
      navigate('/daily')
    }
  }

  const handleContinueOrStartMock = async () => {
    if (mockStarted && !mockCompleted && activeMockId) {
      navigate(`/mock/${activeMockId}`)
    } else {
      navigate('/mock')
    }
  }

  const levelData = calculateLevel(xp)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header with XP Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div>
          <h1 className="font-display font-bold text-heading-lg text-text-primary-light dark:text-text-primary-dark">
            Welcome back, Aspirant!
          </h1>
          <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
            Day {streak.current} of your UPSC Prelims quest {streak.current > 0 ? '🔥' : '🚀'}
          </p>
        </div>
        <div className="w-full sm:w-72">
          <XPBar xp={xp} showLevel showLabel size="lg" />
        </div>
      </motion.div>

      {/* Streak Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/30"
            >
              <Flame className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Current Streak</p>
              <p className="font-mono font-bold text-3xl text-accent">{streak.current}</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-right">
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Longest</p>
              <p className="font-mono font-bold text-xl text-text-primary-light dark:text-text-primary-dark">{streak.longest}</p>
            </div>
            <div>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Freezes</p>
              <p className="font-mono font-bold text-xl text-warning">{streak.freezes}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Primary CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        <Button
          variant="primary"
          size="xl"
          fullWidth
          onClick={handleDailyQuiz}
          iconLeft={<BookOpen className="w-5 h-5" />}
        >
          Start Daily Quiz (10 Q)
        </Button>
        <Button
          variant="secondary"
          size="xl"
          fullWidth
          onClick={handleContinueOrStartMock}
          iconLeft={<Timer className="w-5 h-5" />}
        >
          {mockStarted && !mockCompleted ? 'Continue Mock' : 'Test 01 Mock (100 Q)'}
        </Button>
      </motion.div>

      {/* Subject Mastery Rings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark">
            Subject Mastery
          </h2>
          <Badge variant="outline" size="sm">Test 01: Polity Active</Badge>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {subjectOrder.map((subjectCode, index) => {
            const progress = mastery[subjectCode] || 0
            return (
              <motion.div
                key={subjectCode}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                whileHover={{ y: -3 }}
                className="mastery-ring cursor-pointer"
                onClick={() => navigate('/practice')}
              >
                <Ring
                  progress={progress}
                  size={72}
                  strokeWidth={5}
                  subject={subjectCode as any}
                  showLabel={true}
                  label={getSubjectIcon(subjectCode)}
                />
                <p className="mt-2 text-sm font-medium text-text-primary-light dark:text-text-primary-dark text-center">
                  {subjectCode === 'ca' ? 'CA' : subjectCode.charAt(0).toUpperCase() + subjectCode.slice(1)}
                </p>
                <p className="text-xs text-text-muted-light dark:text-text-muted-dark text-center">
                  {progress}%
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>

      {/* Weakness Radar */}
      {weaknesses.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Weakness Radar</h3>
          </div>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mb-3">
            Focus on these topics to boost your accuracy
          </p>
          <div className="space-y-2">
            {weaknesses.map((w, i) => (
              <motion.div
                key={`${w.subject}-${w.topic}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="weakness-item"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-warning" />
                  <span className="font-medium text-text-primary-light dark:text-text-primary-dark">{w.topic}</span>
                  <span className="text-xs text-text-muted-light dark:text-text-muted-dark capitalize">({w.subject})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Ring progress={w.accuracy} size={36} strokeWidth={4} color="warning" showLabel={true} label={`${w.accuracy}%`} />
                  <Button variant="ghost" size="sm" onClick={() => navigate('/practice')}>
                    Practice
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <Card className="stat-card text-center" hover>
          <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
          <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{xp.toLocaleString()}</p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Total XP</p>
        </Card>
        <Card className="stat-card text-center" hover>
          <Award className="w-6 h-6 text-warning mx-auto mb-2" />
          <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{badges.length}</p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Badges Earned</p>
        </Card>
        <Card className="stat-card text-center" hover>
          <Zap className="w-6 h-6 text-success mx-auto mb-2" />
          <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{levelData.level}</p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Current Level</p>
        </Card>
        <Card className="stat-card text-center" hover>
          <Clock className="w-6 h-6 text-primary-500 mx-auto mb-2" />
          <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{streak.current}</p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Day Streak</p>
        </Card>
      </motion.div>
    </div>
  )
}
