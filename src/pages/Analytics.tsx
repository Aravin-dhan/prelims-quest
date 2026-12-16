import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Target, Clock, Award, Download, BookOpen, BarChart3 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Tabs } from '@/components/ui/Tabs'
import { Ring } from '@/components/ui/Ring'
import { supabaseHelpers } from '@/lib/supabase/client'

const subjectOrder = ['polity', 'economy', 'environment', 'scitech', 'history', 'geography', 'ca']

export function Analytics() {
  const [overview, setOverview] = useState({
    totalQuestions: 0,
    accuracy: 0,
    avgTime: 0,
    totalXP: 0,
    currentStreak: 0,
  })
  const [subjectStats, setSubjectStats] = useState<Record<string, { correct: number; total: number; accuracy: number; avgTime: number }>>({})
  const [mockHistory, setMockHistory] = useState<Array<{ id: string; date: string; score: number; maxScore: number; accuracy: number; type: string }>>([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('month')
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    loadAnalytics()
  }, [timeRange])

  const loadAnalytics = async () => {
    setLoading(true)
    try {
      const { attempts, mocks } = await supabaseHelpers.getUserStats()
      const now = new Date()
      const cutoff = new Date(0)
      if (timeRange === 'week') {
        cutoff.setTime(now.getTime() - 7 * 86400000)
      } else if (timeRange === 'month') {
        cutoff.setTime(now.getTime() - 30 * 86400000)
      }

      const filteredAttempts = attempts.filter((a) => new Date(a.created_at) >= cutoff)
      const totalQuestions = filteredAttempts.length
      const correct = filteredAttempts.filter((a) => a.is_correct).length
      const accuracy = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0
      const avgTime =
        totalQuestions > 0
          ? Math.round(filteredAttempts.reduce((sum, a) => sum + a.time_taken_ms, 0) / totalQuestions / 1000)
          : 0

      const storedXp = parseInt(localStorage.getItem('prelimsquest_xp') || '0', 10)
      const storedStreak = JSON.parse(localStorage.getItem('prelimsquest_streak') || '{"current":0}')

      setOverview({
        totalQuestions,
        accuracy,
        avgTime,
        totalXP: storedXp,
        currentStreak: storedStreak.current || 0,
      })

      const subjectMap: Record<string, { correct: number; total: number; time: number }> = {}
      for (const attempt of filteredAttempts) {
        const subject = attempt.subject || 'polity'
        if (!subjectMap[subject]) subjectMap[subject] = { correct: 0, total: 0, time: 0 }
        subjectMap[subject].total++
        subjectMap[subject].time += attempt.time_taken_ms
        if (attempt.is_correct) subjectMap[subject].correct++
      }

      const subjectAccuracy: Record<string, { correct: number; total: number; accuracy: number; avgTime: number }> = {}
      for (const [subject, data] of Object.entries(subjectMap)) {
        subjectAccuracy[subject] = {
          correct: data.correct,
          total: data.total,
          accuracy: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
          avgTime: data.total > 0 ? Math.round(data.time / data.total / 1000) : 0,
        }
      }
      setSubjectStats(subjectAccuracy)
      setMockHistory(mocks)
    } catch (err) {
      console.error('Failed to load analytics:', err)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'subjects', label: 'Subjects', icon: <Target className="w-4 h-4" /> },
    { id: 'mocks', label: 'Mock History', icon: <Clock className="w-4 h-4" /> },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark">
              Analytics
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
              Track your progress and negative-marking cost
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as 'week' | 'month' | 'all')}
              className="input-base w-36"
            >
              <option value="week">Last Week</option>
              <option value="month">Last Month</option>
              <option value="all">All Time</option>
            </select>
            <Button
              variant="outline"
              iconLeft={<Download className="w-4 h-4" />}
              onClick={() => {
                const blob = new Blob([JSON.stringify({ overview, subjectStats, mockHistory }, null, 2)], { type: 'application/json' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = `prelimsquest-analytics-${new Date().toISOString().split('T')[0]}.json`
                a.click()
                URL.revokeObjectURL(url)
              }}
            >
              Export
            </Button>
          </div>
        </div>
      </motion.div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} variant="pills" className="mb-6" />

      {loading ? (
        <div className="flex h-[40vh] items-center justify-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6"
          >
            <Card className="stat-card text-center">
              <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{overview.totalQuestions}</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Questions</p>
            </Card>
            <Card className="stat-card text-center">
              <Target className="w-6 h-6 text-success mx-auto mb-2" />
              <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{overview.accuracy}%</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Accuracy</p>
            </Card>
            <Card className="stat-card text-center">
              <Clock className="w-6 h-6 text-warning mx-auto mb-2" />
              <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{overview.avgTime}s</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Avg Time/Q</p>
            </Card>
            <Card className="stat-card text-center">
              <Award className="w-6 h-6 text-warning mx-auto mb-2" />
              <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{overview.totalXP.toLocaleString()}</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Total XP</p>
            </Card>
            <Card className="stat-card text-center">
              <TrendingUp className="w-6 h-6 text-accent mx-auto mb-2" />
              <p className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{overview.currentStreak}</p>
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Streak</p>
            </Card>
          </motion.div>

          {(activeTab === 'overview' || activeTab === 'subjects') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <h2 className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark mb-4">
                Subject Performance
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {subjectOrder.map((subject) => {
                  const data = subjectStats[subject] || { correct: 0, total: 0, accuracy: 0, avgTime: 0 }
                  return (
                    <Card key={subject} className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium text-text-primary-light dark:text-text-primary-dark capitalize">
                          {subject === 'ca' ? 'Current Affairs' : subject}
                        </span>
                        <Badge variant={data.accuracy >= 70 ? 'success' : data.accuracy >= 50 ? 'warning' : 'default'} size="sm">
                          {data.accuracy}%
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-text-secondary-light dark:text-text-secondary-dark">Questions</span>
                          <span className="font-medium">{data.correct}/{data.total}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-text-secondary-light dark:text-text-secondary-dark">Avg Time</span>
                          <span className="font-medium">{data.avgTime}s</span>
                        </div>
                        <Ring progress={data.accuracy} size={48} strokeWidth={4} subject={subject as any} showLabel={false} />
                      </div>
                    </Card>
                  )
                })}
              </div>
            </motion.div>
          )}

          {(activeTab === 'overview' || activeTab === 'mocks') && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6">
              <h2 className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark mb-4">
                Mock Test History
              </h2>
              {mockHistory.length === 0 ? (
                <Card className="p-6 text-center text-text-secondary-light dark:text-text-secondary-dark">
                  Complete a mock test to see your history here.
                </Card>
              ) : (
                <div className="space-y-3">
                  {mockHistory.map((mock) => (
                    <Card key={mock.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                            <BookOpen className="w-6 h-6 text-accent" />
                          </div>
                          <div>
                            <p className="font-medium text-text-primary-light dark:text-text-primary-dark">{mock.type}</p>
                            <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{mock.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-mono text-xl font-bold text-text-primary-light dark:text-text-primary-dark">{mock.score}</p>
                            <p className="text-xs text-text-muted-light dark:text-text-muted-dark">/ {mock.maxScore || 200}</p>
                          </div>
                          <Badge variant={mock.accuracy >= 70 ? 'success' : mock.accuracy >= 50 ? 'warning' : 'danger'}>
                            {mock.accuracy}% Acc
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </>
      )}
    </div>
  )
}
