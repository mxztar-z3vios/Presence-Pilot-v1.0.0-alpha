import { usePageTitle } from '../hooks/usePageTitle'

type PageTemplateProps = {
  title: string
  description: string
}

export function PageTemplate({ title, description }: PageTemplateProps) {
  usePageTitle(title)

  return (
    <section className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
      </header>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm text-slate-700">
          This is a foundation placeholder screen. Functional workflows will be added in future PRs.
        </p>
      </div>
    </section>
  )
}
