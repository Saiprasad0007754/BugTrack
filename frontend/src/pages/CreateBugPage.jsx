import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate } from 'react-router-dom'
import BugForm from '../components/BugForm'
import PageHeader from '../components/PageHeader'
import { bugService } from '../services/bugService'
import { getApiErrorMessage } from '../utils/apiError'

export default function CreateBugPage() {
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleCreate(values) {
    setSubmitting(true)
    setError('')
    try {
      const result = await bugService.create(values)
      toast.success('Bug report created.')
      navigate(`/bugs/${result.bug._id}`)
    } catch (requestError) {
      const message = getApiErrorMessage(requestError)
      setError(message)
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Link to="/bugs" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to reports
      </Link>
      <PageHeader
        eyebrow="New issue"
        title="Create a bug report"
        description="Capture the details so you can prioritize and resolve the issue."
      />
      <div className="max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-7">
        <BugForm onSubmit={handleCreate} submitting={submitting} error={error} />
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-400">
        Reports are private to your account. You can update or close them at any time.
      </p>
    </>
  )
}
