import type { NavigationItem } from '../types/navigation'
import { ROUTES } from '../lib/routes'

export const APP_NAVIGATION: NavigationItem[] = [
  { label: 'Home', path: ROUTES.home },
  { label: 'Onboarding', path: ROUTES.onboarding },
  { label: 'Dashboard', path: ROUTES.dashboard },
  { label: 'Brand Voice', path: ROUTES.brandVoice },
  { label: 'Content Planner', path: ROUTES.contentPlanner },
  { label: 'Scheduler', path: ROUTES.scheduler },
  { label: 'Settings', path: ROUTES.settings },
]
