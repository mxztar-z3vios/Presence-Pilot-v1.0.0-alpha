import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '../layouts/AppShell'
import { ROUTES } from '../lib/routes'
import { BrandVoicePage } from '../pages/BrandVoicePage'
import { ContentPlannerPage } from '../pages/ContentPlannerPage'
import { DashboardPage } from '../pages/DashboardPage'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { OnboardingPage } from '../pages/OnboardingPage'
import { SchedulerPage } from '../pages/SchedulerPage'
import { SettingsPage } from '../pages/SettingsPage'

export function App() {
  return (
    <AppShell>
      <Routes>
        <Route path={ROUTES.home} element={<HomePage />} />
        <Route path={ROUTES.onboarding} element={<OnboardingPage />} />
        <Route path={ROUTES.dashboard} element={<DashboardPage />} />
        <Route path={ROUTES.brandVoice} element={<BrandVoicePage />} />
        <Route path={ROUTES.contentPlanner} element={<ContentPlannerPage />} />
        <Route path={ROUTES.scheduler} element={<SchedulerPage />} />
        <Route path={ROUTES.settings} element={<SettingsPage />} />
        <Route path={ROUTES.root} element={<Navigate to={ROUTES.home} replace />} />
        <Route path={ROUTES.notFound} element={<NotFoundPage />} />
      </Routes>
    </AppShell>
  )
}
