import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useMockStore } from '@/stores/mockStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Ring } from '@/components/ui/Ring'
import { Confetti } from '@/components/game/Confetti'

export function MockResults() {
  const navigate = useNavigate()
  const { results, questions, resetMock } = useMockStore()
  const [confettiTrigger, setConfettiTrigger] = useState(0)

  useEffect(() => {
    if (!results) {
      navigate('/mock')
    } else if (results.score >= 100) {
      setConfettiTrigger((c) => c + 1)
    }
  }, [results, navigate])

  if (!results) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const { score, correct, wrong, skipped, negativeMarks, subjectBreakdown } = results
  const total = correct + wrong + skipped
  const maxScore = (questions.length || total) * 2
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0

  return (
    <div className="max-w-3xl mx-auto">
      <Confetti trigger={confettiTrigger} count={100} />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <button onClick={() => { resetMock(); navigate('/mock') }} className="p-2 rounded-xl hover:bg-surface-hover transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <Badge variant="xp" size="sm">+200 XP</Badge>
          <Badge variant={accuracy >= 70 ? 'success' : accuracy >= 50 ? 'warning' : 'danger'} size="sm">
            {accuracy}% Accuracy
          </Badge>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <Card className="p-6">
          <div className="text-center mb-6">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <Ring
                progress={accuracy}
                size={128}
                strokeWidth={8}
                color={accuracy >= 70 ? 'success' : accuracy >= 50 ? 'warning' : 'danger'}
                showLabel={true}
                label="Accuracy"
              />
            </div>
            <h2 className="font-display font-bold text-heading-xl text-text-primary-light dark:text-text-primary-dark">
              {score} / {maxScore}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 rounded-xl bg-success/10 border border-success/20">
              <div className="font-mono text-2xl font-bold text-success">{correct}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Correct</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-danger/10 border border-danger/20">
              <div className="font-mono text-2xl font-bold text-danger">{wrong}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Wrong</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-warning/10 border border-warning/20">
              <div className="font-mono text-2xl font-bold text-warning">{skipped}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Skipped</div>
            </div>
            <div className="text-center p-3 rounded-xl bg-border-light/40 dark:bg-border-dark/40 border border-border-light dark:border-border-dark">
              <div className="font-mono text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">-{negativeMarks.toFixed(2)}</div>
              <div className="text-xs text-text-muted-light dark:text-text-muted-dark">Negative Cost</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" onClick={() => { resetMock(); navigate('/mock') }} iconLeft={<RefreshCw className="w-4 h-4" />}>
              Back to Mocks
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/analytics')} iconLeft={<BookOpen className="w-4 h-4" />}>
              View Analytics
            </Button>
          </div>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="font-semibold text-text-primary-light dark:text-text-primary-dark mb-4">Subject Breakdown</h3>
        <div className="space-y-3">
          {Object.entries(subjectBreakdown).map(([subject, data]) => {
            const subjectAccuracy = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0
            return (
              <Card key={subject} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text-primary-light dark:text-text-primary-dark capitalize">{subject}</p>
                    <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{data.correct}/{data.total} correct</p>
                  </div>
                  <Ring progress={subjectAccuracy} size={48} strokeWidth={4} subject={subject as any} showLabel={true} />
                </div>
              </Card>
            )
          })}
        </div>
      </motion.div>
    </div>
  )
}
