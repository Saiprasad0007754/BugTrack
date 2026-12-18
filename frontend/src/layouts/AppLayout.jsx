import {
  Activity,
  Bug,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  UserRound,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getInitials } from '../utils/format'

const navigation = [
  { label: 'Overview', to: '/', icon: LayoutDashboard, end: true },
  { label: 'All bug reports', to: '/bugs', icon: Bug },
]

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <>
      <div className="flex h-[76px] items-center gap-3 border-b border-white/[0.08] px-6">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-950/40">
          <Bug className="h-5 w-5 text-white" aria-hidden="true" />
        </span>
        <span className="text-lg font-bold tracking-tight text-white">BugTrack</span>
        <span className="ml-auto rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-400">
          BETA
        </span>
      </div>

      <div className="px-4 pt-7">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
          Workspace
        </p>
        <nav className="mt-3 space-y-1">
          {navigation.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-500/15 text-white ring-1 ring-inset ring-indigo-400/15'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100'
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              {label}
              {to === '/bugs' && (
                <span className="ml-auto rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] text-slate-400">
                  Mine
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mx-4 mt-8 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-indigo-500/15 to-sky-500/[0.06] p-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-400/15 text-indigo-200">
          <Activity className="h-4 w-4" aria-hidden="true" />
        </div>
        <p className="mt-3 text-sm font-semibold text-white">Stay on top of it</p>
        <p className="mt-1 text-xs leading-5 text-slate-400">
          Turn every report into a clear next step.
        </p>
        <NavLink
          to="/bugs/new"
          onClick={onNavigate}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-indigo-200"
        >
          Create a report <Plus className="h-3.5 w-3.5" aria-hidden="true" />
        </NavLink>
      </div>

      <div className="mt-auto border-t border-white/[0.08] p-4">
        <NavLink
          to="/profile"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-white/[0.05]"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-700 text-xs font-bold text-white">
            {getInitials(user?.name)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-100">{user?.name}</span>
            <span className="block truncate text-xs text-slate-500">{user?.email}</span>
          </span>
          <ChevronDown className="h-4 w-4 text-slate-500" aria-hidden="true" />
        </NavLink>
        <div className="mt-2 flex gap-1">
          <NavLink
            to="/profile"
            onClick={onNavigate}
            className="flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-white/[0.05] hover:text-white"
          >
            <UserRound className="h-4 w-4" aria-hidden="true" />
            Profile
          </NavLink>
          <button
            type="button"
            onClick={handleLogout}
            className="flex flex-1 items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:bg-white/[0.05] hover:text-rose-300"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </button>
        </div>
      </div>
    </>
  )
}

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[270px] flex-col bg-[#101a35] transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="absolute right-3 top-5 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <SidebarContent onNavigate={() => setSidebarOpen(false)} />
      </aside>

      <div className="lg:pl-[270px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden items-center gap-2 text-sm text-slate-400 sm:flex">
              <span>Workspace</span>
              <span className="text-slate-300">/</span>
              <span className="font-medium text-slate-700">
                {location.pathname === '/' ? 'Overview' : location.pathname.startsWith('/bugs') ? 'Bug reports' : 'Profile'}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-right sm:block">
              <span className="block text-xs font-semibold text-slate-700">{user?.name}</span>
              <span className="block text-[11px] text-slate-400">Personal workspace</span>
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-xs font-bold text-indigo-700">
              {getInitials(user?.name)}
            </span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1440px] px-4 py-7 sm:px-8 sm:py-9">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
