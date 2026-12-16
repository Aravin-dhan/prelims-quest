import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Target, BookOpen, Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useQuizStore } from '@/stores/quizStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { SEED_QUESTIONS } from '@/data/seedQuestions'
import { getLocalAttempts } from '@/lib/supabase/client'

export function Practice() {
  const navigate = useNavigate()
  const { startQuiz } = useQuizStore()
  const [activeTab, setActiveTab] = useState<'topic' | 'browser'>('topic')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<string>('all')

  const attempts = useMemo(() => getLocalAttempts(), [])

  const topics = useMemo(() => {
    const map = new Map<string, { count: number; correct: number; attempted: number }>()
    for (const q of SEED_QUESTIONS) {
      if (!map.has(q.topic)) map.set(q.topic, { count: 0, correct: 0, attempted: 0 })
      map.get(q.topic)!.count++
    }
    for (const a of attempts) {
      if (map.has(a.topic)) {
        map.get(a.topic)!.attempted++
        if (a.is_correct) map.get(a.topic)!.correct++
      }
    }
    return Array.from(map.entries()).map(([name, stats]) => ({ name, ...stats }))
  }, [attempts])

  const filteredQuestions = useMemo(() => {
    return SEED_QUESTIONS.filter((q) => {
      const matchesTopic = selectedTopic === 'all' || q.topic === selectedTopic
      const matchesSearch =
        !searchQuery ||
        q.stem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.topic.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesTopic && matchesSearch
    })
  }, [selectedTopic, searchQuery])

  const handleStartTopicDrill = (topicName: string) => {
    const pool = topicName === 'all' ? SEED_QUESTIONS : SEED_QUESTIONS.filter((q) => q.topic === topicName)
    const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, 15)
    startQuiz('practice', picked, picked.length * 60)
    navigate('/daily')
  }

  const tabs = [
    { id: 'topic', label: 'Topic Drill', icon: <Target className="w-4 h-4" /> },
    { id: 'browser', label: 'Question Bank (100 Q)', icon: <BookOpen className="w-4 h-4" /> },
  ]

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark">
          Practice — Polity & Constitution
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
          All 100 questions from InsightsIAS Prelims 2027 Test 01, organized by topic
        </p>
      </motion.div>

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as 'topic' | 'browser')}
        variant="pills"
        className="mb-6"
      />

      {activeTab === 'topic' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="p-5 flex flex-col justify-between border-accent/40 bg-accent/5" hover>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl">🏛️</span>
                  <Badge variant="xp" size="sm">100 Q</Badge>
                </div>
                <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">Full Polity Mix</h3>
                <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1">
                  Random 15 questions across all Test 01 topics
                </p>
              </div>
              <Button variant="primary" size="sm" fullWidth className="mt-4" onClick={() => handleStartTopicDrill('all')} iconLeft={<Play className="w-4 h-4" />}>
                Start Drill
              </Button>
            </Card>

            {topics.map((t, idx) => {
              const acc = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : null
              return (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <Card className="p-5 flex flex-col justify-between h-full" hover>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" size="sm">{t.count} Questions</Badge>
                        {acc !== null && (
                          <Badge variant={acc >= 70 ? 'success' : 'warning'} size="sm">{acc}% Acc</Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">{t.name}</h3>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      fullWidth
                      className="mt-4"
                      onClick={() => handleStartTopicDrill(t.name)}
                      iconLeft={<Play className="w-4 h-4" />}
                    >
                      Practice Topic
                    </Button>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      )}

      {activeTab === 'browser' && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <Card className="p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted-light" />
                <input
                  type="text"
                  placeholder="Search questions or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-base pl-10"
                />
              </div>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="input-base w-full sm:w-64"
              >
                <option value="all">All Topics ({SEED_QUESTIONS.length})</option>
                {topics.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({t.count})
                  </option>
                ))}
              </select>
            </div>
          </Card>

          <div className="space-y-3">
            {filteredQuestions.map((q) => (
              <Card key={q.id} className="p-4" hover>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" size="sm">Q.{q.number}</Badge>
                      <Badge variant="info" size="sm">{q.topic}</Badge>
                    </div>
                    <p className="text-body-sm text-text-primary-light dark:text-text-primary-dark whitespace-pre-line line-clamp-3">
                      {q.stem}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      startQuiz('practice', [q], 120)
                      navigate('/daily')
                    }}
                  >
                    Solve
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
