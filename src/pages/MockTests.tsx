import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Play, Clock, History, BookOpen, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useMockStore } from '@/stores/mockStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Tabs, TabPanels } from '@/components/ui/Tabs'
import { SEED_QUESTIONS } from '@/data/seedQuestions'
import { getLocalMocks } from '@/lib/supabase/client'

const mockTabs = [
  { id: 'full', label: 'Full Test 01', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'sectional', label: 'Topic Mocks', icon: <Filter className="w-4 h-4" /> },
]

export function MockTests() {
  const navigate = useNavigate()
  const { startMock, resetMock } = useMockStore()
  const [activeTab, setActiveTab] = useState('full')
  const [loading, setLoading] = useState<string | null>(null)
  const history = useMemo(() => getLocalMocks(), [])

  const fullMocks = [
    {
      id: 'test01-full',
      name: 'InsightsIAS Prelims 2027 — Test 01 (Full)',
      questions: SEED_QUESTIONS,
      time: 120,
      type: 'full',
      description: 'Complete 100 questions from Test 01 Polity & Constitution (2 hours)',
    },
    {
      id: 'test01-half-1',
      name: 'Test 01 — First Half (Q.1–50)',
      questions: SEED_QUESTIONS.slice(0, 50),
      time: 60,
      type: 'sectional',
      description: 'Questions 1 to 50 (60 minutes)',
    },
    {
      id: 'test01-half-2',
      name: 'Test 01 — Second Half (Q.51–100)',
      questions: SEED_QUESTIONS.slice(50, 100),
      time: 60,
      type: 'sectional',
      description: 'Questions 51 to 100 (60 minutes)',
    },
  ]

  const topicMocks = useMemo(() => {
    const groups = new Map<string, typeof SEED_QUESTIONS>()
    for (const q of SEED_QUESTIONS) {
      if (!groups.has(q.topic)) groups.set(q.topic, [])
      groups.get(q.topic)!.push(q)
    }
    return Array.from(groups.entries()).map(([topic, qs]) => ({
      id: `topic-${topic.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: `${topic} Mini-Mock`,
      questions: qs,
      time: Math.max(10, Math.round(qs.length * 1.2)),
      type: 'sectional',
      description: `${qs.length} questions from Test 01`,
    }))
  }, [])

  const handleStartMock = async (mock: any) => {
    setLoading(mock.id)
    resetMock()
    const sessionId = await startMock(mock.type, mock.questions, mock.time * 60, mock.name)
    setLoading(null)
    navigate(`/mock/${sessionId}`)
  }

  const renderMockCard = (mock: any) => (
    <motion.div
      key={mock.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card className="p-4" hover>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark">{mock.name}</h3>
            {mock.description && (
              <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1">{mock.description}</p>
            )}
            <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary-light dark:text-text-secondary-dark">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {mock.time} min</span>
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {mock.questions.length} Q</span>
            </div>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleStartMock(mock)}
            disabled={loading === mock.id}
            iconLeft={<Play className="w-4 h-4" />}
          >
            {loading === mock.id ? 'Loading...' : 'Start'}
          </Button>
        </div>
      </Card>
    </motion.div>
  )

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark">
          Mock Tests
        </h1>
        <p className="text-text-secondary-light dark:text-text-secondary-dark mt-1">
          Timed UPSC Prelims simulation with negative marking (+2 / -0.66)
        </p>
      </motion.div>

      <Tabs tabs={mockTabs} activeTab={activeTab} onChange={setActiveTab} variant="pills" className="mb-6" />

      <TabPanels tabs={mockTabs} activeTab={activeTab}>
        {(tab) => (
          <div className="space-y-3">
            {tab.id === 'full' && fullMocks.map(renderMockCard)}
            {tab.id === 'sectional' && topicMocks.map(renderMockCard)}
          </div>
        )}
      </TabPanels>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h2 className="font-display font-semibold text-heading-md text-text-primary-light dark:text-text-primary-dark mb-4">
          Recent Mocks
        </h2>
        {history.length === 0 ? (
          <Card className="p-6 text-center">
            <History className="w-10 h-10 text-text-muted-light mx-auto mb-2" />
            <p className="text-text-secondary-light dark:text-text-secondary-dark">No mock tests completed yet</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {history.map((h: any) => (
              <Card key={h.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-text-primary-light dark:text-text-primary-dark">{h.name}</p>
                  <p className="text-xs text-text-muted-light dark:text-text-muted-dark">{h.date} • {h.correct}✓ {h.wrong}✗ {h.skipped}–</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-lg">{h.score}/{h.maxScore}</span>
                  <Badge variant={h.accuracy >= 70 ? 'success' : h.accuracy >= 50 ? 'warning' : 'danger'}>{h.accuracy}%</Badge>
                </div>
              </Card>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  )
}
