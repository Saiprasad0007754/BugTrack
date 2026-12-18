import { ArrowLeft, CalendarDays, Copy, Trash2 } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import BugForm from '../components/BugForm'
import Button from '../components/Button'
import ConfirmDialog from '../components/ConfirmDialog'
import PageHeader from '../components/PageHeader'
import SeverityBadge from '../components/SeverityBadge'
import StatusBadge from '../components/StatusBadge'
import { ErrorState, LoadingState } from '../components/StatePanel'
import { bugService } from '../services/bugService'
import { getApiErrorMessage } from '../utils/apiError'
import { formatDate } from '../utils/format'

export default function BugDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [bug, setBug] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const loadBug = useCallback(async () => {
    try {
      const result = await bugService.get(id)
      setBug(result.bug)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setBug(null)
      setError('')
      setLoading(true)
      loadBug()
    }, 0)
    return () => window.clearTimeout(timeout)
  }, [loadBug])

  function retryLoadBug() {
    setLoading(true)
    setError('')
    loadBug()
  }

  async function handleUpdate(values) {
    setSubmitting(true)
    setFormError('')
    try {
      const result = await bugService.update(id, values)
      setBug(result.bug)
      toast.success('Bug report updated.')
    } catch (requestError) {
      const message = getApiErrorMessage(requestError)
      setFormError(message)
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    setDeleting(true)
    try {
      await bugService.remove(id)
      toast.success('Bug report deleted.')
      navigate('/bugs', { replace: true })
    } catch (requestError) {
      toast.error(getApiErrorMessage(requestError))
      setDeleteOpen(false)
    } finally {
      setDeleting(false)
    }
  }

  async function copyId() {
    try {
      await navigator.clipboard.writeText(id)
      toast.success('Report ID copied.')
    } catch {
      toast.error('Could not copy the report ID.')
    }
  }

  if (loading) return <LoadingState label="Loading bug report…" />
  if (error) return <div className="rounded-2xl border border-slate-200 bg-white"><ErrorState message={error} onRetry={retryLoadBug} /></div>
  if (!bug) return null

  return (
    <>
      <Link to="/bugs" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-indigo-600">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to reports
      </Link>
      <PageHeader
        eyebrow="Bug report"
        title={bug.title}
        description="Review the report and update its details or status."
        action={
          <Button variant="danger" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-sm shadow-slate-900/[0.02]">
        <StatusBadge status={bug.status} />
        <SeverityBadge severity={bug.severity} />
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{bug.category}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-slate-500">
          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
          Reported {formatDate(bug.createdAt)}
        </span>
        <button type="button" onClick={copyId} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          #{bug._id.slice(-6)}
        </button>
      </div>

      <div className="max-w-3xl rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/[0.02] sm:p-7">
        <div className="mb-6 border-b border-slate-100 pb-5">
          <h2 className="text-base font-bold text-slate-900">Report details</h2>
          <p className="mt-1 text-sm text-slate-500">Keep the description and triage information up to date.</p>
        </div>
        <BugForm
          key={bug._id}
          bug={bug}
          onSubmit={handleUpdate}
          submitLabel="Save changes"
          submitting={submitting}
          error={formError}
        />
      </div>
      <ConfirmDialog
        open={deleteOpen}
        title="Delete this report?"
        description="This action can’t be undone. The bug report will be permanently removed from your workspace."
        busy={deleting}
        onCancel={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </>
  )
}
