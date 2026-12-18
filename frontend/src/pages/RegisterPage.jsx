import { ArrowRight, LockKeyhole, Mail, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import FormField from '../components/FormField'
import { useAuth } from '../hooks/useAuth'
import { getApiErrorMessage } from '../utils/apiError'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await register({ ...values, name: values.name.trim(), email: values.email.trim() })
      navigate('/', { replace: true })
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <p className="text-sm font-semibold text-indigo-600">Get started</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Create your account</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        A calmer, clearer way to manage every issue.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}
        <div className="relative">
          <FormField
            id="name"
            name="name"
            label="Full name"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={values.name}
            onChange={updateField}
            required
          />
          <UserRound className="pointer-events-none absolute right-3.5 top-[38px] h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
        <div className="relative">
          <FormField
            id="email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={updateField}
            required
          />
          <Mail className="pointer-events-none absolute right-3.5 top-[38px] h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
        <div className="relative">
          <FormField
            id="password"
            name="password"
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={values.password}
            onChange={updateField}
            minLength={8}
            required
          />
          <LockKeyhole className="pointer-events-none absolute right-3.5 top-[38px] h-4 w-4 text-slate-400" aria-hidden="true" />
        </div>
        <p className="-mt-2 text-xs text-slate-400">
          Use at least 8 characters. Your password is stored securely.
        </p>
        <Button type="submit" className="w-full" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
          {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </Button>
      </form>

      <p className="mt-7 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
          Sign in
        </Link>
      </p>
    </div>
  )
}
