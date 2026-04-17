import { type PropsWithChildren, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { APP_NAVIGATION } from '../app/navigation'

export function AppShell({ children }: PropsWithChildren) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-slate-500">PresencePilot</p>
            <p className="text-sm font-semibold text-slate-900">AI-assisted planning foundation</p>
          </div>
          <button
            type="button"
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 md:hidden"
            onClick={() => setMenuOpen((current) => !current)}
          >
            Menu
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:px-8 md:grid-cols-[240px,1fr]">
        <aside className="hidden md:block">
          <nav className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <ul className="space-y-1">
              {APP_NAVIGATION.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {menuOpen ? (
          <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm md:hidden">
            <nav>
              <ul className="space-y-1">
                {APP_NAVIGATION.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2 text-sm font-medium transition ${
                          isActive
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`
                      }
                      onClick={closeMenu}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        ) : null}

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  )
}
