import { Link } from 'react-router-dom'
import { ROUTES } from '../lib/routes'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Not Found')

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <p className="text-sm text-slate-600">The page you requested does not exist in PresencePilot.</p>
      <Link
        className="inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        to={ROUTES.home}
      >
        Return to Home
      </Link>
    </section>
  )
}
