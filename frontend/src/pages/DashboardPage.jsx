import {
  AlertTriangle,
  ArrowRight,
  Bug,
  CheckCircle2,
  CircleDashed,
  Clock3,
  Plus,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import BugTable from '../components/BugTable'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { ErrorState, LoadingState } from '../components/StatePanel'
import { useAuth } from '../hooks/useAuth'
import { bugService } from '../services/bugService'
import { getApiErrorMessage } from '../utils/apiError'

export default function DashboardPage() {
  const { user } = useAuth()
  const [bugs, setBugs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadBugs = useCallback(async () => {
    try {
      const result = await bugService.list()
      setBugs(result.bugs)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeout = window.setTimeout(loadBugs, 0)
    return () => window.clearTimeout(timeout)
  }, [loadBugs])

  function retryLoadBugs() {
    setLoading(true)
    setError('')
    loadBugs()
  }

  const stats = useMemo(() => [
    { label: 'Total reports', value: bugs.length, icon: Bug, tone: 'indigo' },
    { label: 'Open', value: bugs.filter((bug) => bug.status === 'Open').length, icon: CircleDashed, tone: 'sky' },
    { label: 'In progress', value: bugs.filter((bug) => bug.status === 'In Progress').length, icon: Clock3, tone: 'amber' },
    { label: 'Resolved', value: bugs.filter((bug) => bug.status === 'Resolved').length, icon: CheckCircle2, tone: 'emerald' },
    { label: 'Critical', value: bugs.filter((bug) => bug.severity === 'Critical').length, icon: AlertTriangle, tone: 'rose' },
  ], [bugs])

  return (
    <>
      <PageHeader
        eyebrow="Your workspace"
        title={`Good to see you, ${user?.name?.split(' ')[0] || 'there'}`}
        description="Here’s what’s happening with your bug reports."
        action={<Button to="/bugs/new"><Plus className="h-4 w-4" aria-hidden="true" /> New report</Button>}
      />

      {loading ? (
        <LoadingState label="Loading your dashboard…" />
      ) : error ? (
        <div className="rounded-2xl border border-slate-200 bg-white">
          <ErrorState message={error} onRetry={retryLoadBugs} />
        </div>
      ) : (
        <div className="space-y-8">
          <section aria-label="Bug report summary" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
          </section>

          <section>
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-slate-900">Recent reports</h2>
                <p className="mt-1 text-sm text-slate-500">The latest issues you’ve reported.</p>
              </div>
              <Link to="/bugs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700">
                View all <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <BugTable
              bugs={bugs.slice(0, 5)}
              emptyTitle="Your workspace is clear"
              emptyDescription="No reports yet. When you find an issue, add it here and keep it moving."
              emptyAction={<Button to="/bugs/new"><Plus className="h-4 w-4" aria-hidden="true" /> Create your first report</Button>}
            />
          </section>
        </div>
      )}
    </>
  )
}
