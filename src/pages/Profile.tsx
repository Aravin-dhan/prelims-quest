import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User, Bell, Palette, Shield, Trash2, Download, ArrowLeft, Flame, Award, Clock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useSettingsStore } from '@/stores/settingsStore'
import { useQuizStore } from '@/stores/quizStore'
import { useMockStore } from '@/stores/mockStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabPanels } from '@/components/ui/Tabs'
import { XPBar } from '@/components/game'
import { BADGES } from '@/lib/game-engine'
import { cn } from '@/lib/utils'

export function Profile() {
  const navigate = useNavigate()
  const {
    theme,
    setTheme,
    notifications,
    toggleNotification,
    soundEnabled,
    toggleSound,
    hapticsEnabled,
    toggleHaptics,
    reducedMotion,
    setReducedMotion,
    dailyQuizTime,
    setDailyQuizTime,
  } = useSettingsStore()
  const { resetQuiz } = useQuizStore()
  const { resetMock } = useMockStore()

  const [xp, setXp] = useState(0)
  const [streak, setStreak] = useState({ current: 0, longest: 0, freezes: 1 })
  const [badges, setBadges] = useState<string[]>([])
  const [activeTab, setActiveTab] = useState<'account' | 'appearance' | 'notifications' | 'data'>('account')

  useEffect(() => {
    const storedXp = parseInt(localStorage.getItem('prelimsquest_xp') || '0', 10)
    const storedStreak = JSON.parse(localStorage.getItem('prelimsquest_streak') || '{"current":0,"longest":0,"freezes":1}')
    const storedBadges = JSON.parse(localStorage.getItem('prelimsquest_badges') || '[]')

    setXp(storedXp)
    setStreak(storedStreak)
    setBadges(storedBadges)
  }, [])

  const tabs = [
    { id: 'account', label: 'Progress', icon: <User className="w-4 h-4" /> },
    { id: 'appearance', label: 'Appearance', icon: <Palette className="w-4 h-4" /> },
    { id: 'notifications', label: 'Preferences', icon: <Bell className="w-4 h-4" /> },
    { id: 'data', label: 'Data', icon: <Download className="w-4 h-4" /> },
  ]

  const handleResetAll = () => {
    if (confirm('This will delete ALL your progress (XP, streak, badges, quiz history). This cannot be undone. Are you sure?')) {
      localStorage.clear()
      resetQuiz()
      resetMock()
      setXp(0)
      setStreak({ current: 0, longest: 0, freezes: 1 })
      setBadges([])
      navigate('/')
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <button onClick={() => navigate('/')} className="p-2 rounded-xl hover:bg-surface-hover transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark">
          Settings
        </h1>
        <div className="w-10" />
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-primary-900">A</span>
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Aspirant</h2>
            <div className="flex items-center gap-2 mt-1">
              <Flame className="w-4 h-4 text-accent" />
              <span className="font-mono text-sm font-bold text-accent">{streak.current} day streak</span>
            </div>
          </div>
          <div className="w-full sm:w-56">
            <XPBar xp={xp} showLevel showLabel size="md" />
          </div>
        </div>
      </motion.div>

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        variant="pills"
        className="mb-6"
      />

      <TabPanels tabs={tabs} activeTab={activeTab}>
        {(tab) => (
          <motion.div key={tab.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {tab.id === 'account' && (
              <div className="space-y-6">
                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Daily Quiz Reminder</h3>
                  </div>
                  <input
                    type="time"
                    value={dailyQuizTime || ''}
                    onChange={(e) => setDailyQuizTime(e.target.value || null)}
                    className="input-base w-full sm:w-48"
                  />
                </Card>

                <Card className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-warning" />
                      <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">
                        Badges ({badges.length}/{BADGES.length})
                      </h3>
                    </div>
                    <Badge variant="xp" size="sm">{xp.toLocaleString()} XP</Badge>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {BADGES.map((badge) => {
                      const earned = badges.includes(badge.id)
                      return (
                        <div
                          key={badge.id}
                          className={cn(
                            'p-3 rounded-xl text-center transition-all',
                            earned
                              ? 'bg-gradient-to-br from-warning/10 to-warning/5 border border-warning/20'
                              : 'bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark opacity-50 grayscale'
                          )}
                        >
                          <div className="text-2xl mb-1">{badge.icon}</div>
                          <p className="text-xs font-medium text-text-primary-light dark:text-text-primary-dark truncate">{badge.name}</p>
                          <p className="text-[10px] text-text-muted-light dark:text-text-muted-dark mt-1">{badge.description}</p>
                        </div>
                      )
                    })}
                  </div>
                </Card>
              </div>
            )}

            {tab.id === 'appearance' && (
              <div className="space-y-6">
                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Palette className="w-5 h-5 text-accent" />
                    <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Theme</h3>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {(['light', 'dark', 'system', 'exam'] as const).map((t) => (
                      <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={cn(
                          'p-4 rounded-xl border-2 transition-all text-center',
                          theme === t
                            ? 'border-accent bg-accent/10'
                            : 'border-border-light dark:border-border-dark hover:border-accent/50'
                        )}
                      >
                        <div
                          className="w-10 h-10 rounded-lg mx-auto mb-2"
                          style={{
                            background:
                              t === 'light'
                                ? 'linear-gradient(135deg, #F8FAFC, #E2E8F0)'
                                : t === 'dark'
                                ? 'linear-gradient(135deg, #0B1D3A, #1E3A5F)'
                                : t === 'system'
                                ? 'linear-gradient(135deg, #F8FAFC, #0B1D3A)'
                                : 'linear-gradient(135deg, #000000, #111111)',
                          }}
                        />
                        <p className="text-sm font-medium capitalize">{t}</p>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-5 h-5 text-accent" />
                    <div>
                      <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Accessibility</h3>
                      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">Reduce motion for animations</p>
                    </div>
                  </div>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="font-medium text-text-primary-light dark:text-text-primary-dark">Reduce Motion</span>
                    <button
                      onClick={() => setReducedMotion(!reducedMotion)}
                      className={cn(
                        'relative w-12 h-6 rounded-full transition-colors',
                        reducedMotion ? 'bg-accent' : 'bg-border-light dark:bg-border-dark'
                      )}
                      role="switch"
                      aria-checked={reducedMotion}
                    >
                      <span
                        className={cn(
                          'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform',
                          reducedMotion ? 'translate-x-6' : 'translate-x-0.5'
                        )}
                      />
                    </button>
                  </label>
                </Card>
              </div>
            )}

            {tab.id === 'notifications' && (
              <div className="space-y-4">
                {Object.entries(notifications).map(([key, value]) => (
                  <Card key={key} className="p-4">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-accent" />
                        <p className="font-medium text-text-primary-light dark:text-text-primary-dark capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleNotification(key as keyof typeof notifications)}
                        className={cn(
                          'relative w-12 h-6 rounded-full transition-colors',
                          value ? 'bg-accent' : 'bg-border-light dark:bg-border-dark'
                        )}
                        role="switch"
                        aria-checked={value}
                      >
                        <span
                          className={cn(
                            'absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform',
                            value ? 'translate-x-6' : 'translate-x-0.5'
                          )}
                        />
                      </button>
                    </label>
                  </Card>
                ))}

                <Card className="p-4">
                  <div className="grid grid-cols-2 gap-4">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-text-primary-light dark:text-text-primary-dark">Sound</span>
                      <button
                        onClick={toggleSound}
                        className={cn('relative w-12 h-6 rounded-full transition-colors', soundEnabled ? 'bg-accent' : 'bg-border-light dark:bg-border-dark')}
                        role="switch"
                        aria-checked={soundEnabled}
                      >
                        <span className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform', soundEnabled ? 'translate-x-6' : 'translate-x-0.5')} />
                      </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-medium text-text-primary-light dark:text-text-primary-dark">Haptics</span>
                      <button
                        onClick={toggleHaptics}
                        className={cn('relative w-12 h-6 rounded-full transition-colors', hapticsEnabled ? 'bg-accent' : 'bg-border-light dark:bg-border-dark')}
                        role="switch"
                        aria-checked={hapticsEnabled}
                      >
                        <span className={cn('absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform', hapticsEnabled ? 'translate-x-6' : 'translate-x-0.5')} />
                      </button>
                    </label>
                  </div>
                </Card>
              </div>
            )}

            {tab.id === 'data' && (
              <div className="space-y-6">
                <Card className="p-4">
                  <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark mb-2">Export Data</h3>
                  <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
                    Download your progress data as JSON.
                  </p>
                  <Button
                    variant="outline"
                    iconLeft={<Download className="w-4 h-4" />}
                    onClick={() => {
                      const data = {
                        xp,
                        streak,
                        badges,
                        quizHistory: JSON.parse(localStorage.getItem('quiz-storage') || '{}'),
                        mockHistory: JSON.parse(localStorage.getItem('mock-storage') || '{}'),
                        exportedAt: new Date().toISOString(),
                      }
                      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
                      const url = URL.createObjectURL(blob)
                      const a = document.createElement('a')
                      a.href = url
                      a.download = `prelimsquest-backup-${new Date().toISOString().split('T')[0]}.json`
                      a.click()
                      URL.revokeObjectURL(url)
                    }}
                  >
                    Export Progress Data
                  </Button>
                </Card>

                <Card className="p-4 border-danger/50">
                  <div className="flex items-center gap-3 mb-2">
                    <Trash2 className="w-5 h-5 text-danger" />
                    <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Danger Zone</h3>
                  </div>
                  <p className="text-text-secondary-light dark:text-text-secondary-dark mb-4">
                    Permanently delete all your local progress.
                  </p>
                  <Button variant="danger" onClick={handleResetAll} iconLeft={<Trash2 className="w-4 h-4" />}>
                    Reset All Progress
                  </Button>
                </Card>
              </div>
            )}
          </motion.div>
        )}
      </TabPanels>
    </div>
  )
}
