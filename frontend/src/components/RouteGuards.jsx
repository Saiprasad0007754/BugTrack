import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'
import { ErrorState, LoadingState } from './StatePanel'

export function ProtectedRoute() {
  const { token, user, loading, authError, refreshProfile } = useAuth()

  if (loading) {
    return <LoadingState label="Restoring your session…" />
  }

  if (!token) {
    return <Navigate to="/login" replace />
  }

  if (authError) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-5">
        <ErrorState message={authError} onRetry={refreshProfile} />
      </main>
    )
  }

  if (!user) {
    return <LoadingState label="Loading your profile…" />
  }

  return <Outlet />
}

export function GuestRoute() {
  const { token, user, loading } = useAuth()

  if (loading) return <LoadingState label="Restoring your session…" />
  if (token && user) return <Navigate to="/" replace />
  return <Outlet />
}

export function NotFoundRoute() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center">
      <div className="max-w-md">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">404</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Page not found</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          That page may have moved, or the link might be out of date.
        </p>
        <Button className="mt-6" to="/">
          Back to workspace
        </Button>
      </div>
    </main>
  )
}
