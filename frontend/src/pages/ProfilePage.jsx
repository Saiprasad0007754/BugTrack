import { AtSign, CalendarDays, LogOut, ShieldCheck, UserRound } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import { useAuth } from '../hooks/useAuth'
import { getInitials } from '../utils/format'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    toast.success('You’ve been signed out.')
    navigate('/login', { replace: true })
  }

  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Your profile"
        description="Your personal account information and session settings."
      />

      <section className="max-w-3xl overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
        <div className="h-28 bg-gradient-to-r from-[#152448] via-indigo-900 to-indigo-600" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="grid h-20 w-20 place-items-center rounded-2xl border-4 border-white bg-indigo-100 text-xl font-bold text-indigo-700 shadow-sm">
              {getInitials(user?.name)}
            </div>
            <Button variant="secondary" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
            </Button>
          </div>
          <div className="mt-4">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">{user?.name}</h2>
            <p className="mt-1 text-sm text-slate-500">BugTrack member</p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <AtSign className="h-3.5 w-3.5" aria-hidden="true" /> Email address
              </div>
              <p className="mt-2 break-all text-sm font-semibold text-slate-800">{user?.email}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Account role
              </div>
              <p className="mt-2 text-sm font-semibold capitalize text-slate-800">{user?.role || 'user'}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <UserRound className="h-3.5 w-3.5" aria-hidden="true" /> Member ID
              </div>
              <p className="mt-2 truncate font-mono text-sm font-medium text-slate-700">{user?.id}</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Session
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-800">Signed in</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
