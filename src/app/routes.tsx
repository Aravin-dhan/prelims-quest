import { Suspense, lazy } from 'react'
import { Routes as RouterRoutes, Route, Navigate } from 'react-router-dom'
import { Layout } from '@/app/layout'

const Dashboard = lazy(() => import('@/pages/Dashboard').then(m => ({ default: m.Dashboard })))
const DailyQuiz = lazy(() => import('@/pages/DailyQuiz').then(m => ({ default: m.DailyQuiz })))
const Practice = lazy(() => import('@/pages/Practice').then(m => ({ default: m.Practice })))
const MockTests = lazy(() => import('@/pages/MockTests').then(m => ({ default: m.MockTests })))
const MockActive = lazy(() => import('@/pages/MockActive').then(m => ({ default: m.MockActive })))
const MockResults = lazy(() => import('@/pages/MockResults').then(m => ({ default: m.MockResults })))
const Analytics = lazy(() => import('@/pages/Analytics').then(m => ({ default: m.Analytics })))
const Profile = lazy(() => import('@/pages/Profile').then(m => ({ default: m.Profile })))

const LoadingFallback = () => (
  <div className="flex h-screen items-center justify-center bg-surface-light dark:bg-surface-dark">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin" />
      <p className="text-text-secondary-light dark:text-text-secondary-dark">Loading...</p>
    </div>
  </div>
)

export function Routes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <RouterRoutes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/daily" element={<DailyQuiz />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/mock" element={<MockTests />} />
          <Route path="/mock/:id" element={<MockActive />} />
          <Route path="/mock/:id/results" element={<MockResults />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </RouterRoutes>
    </Suspense>
  )
}