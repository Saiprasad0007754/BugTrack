import { ArrowRight, LockKeyhole, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage } from '../utils/apiError'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login({ email: email.trim(), password })
      navigate('/', { replace: true })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold text-indigo-600">Welcome back</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Sign in to BugTrack</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Pick up where your team left off.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
        <div className="relative">
          <FormField
            id="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <Mail className="pointer-events-none absolute right-3.5 top-[38px] h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
        <div className="relative">
          <FormField
            id="password"
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <LockKeyhole className="pointer-events-none absolute right-3.5 top-[38px] h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign in'}
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        New to BugTrack?{' '}
        <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
          Create an account
        </Link>
      </p>
      <p className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
        <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
        Your workspace is private and secure
      </p>
    </div>
  )
}
