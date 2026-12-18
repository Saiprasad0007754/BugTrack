import { Filter, Plus, Search, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import BugTable from '../components/BugTable'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import { ErrorState, LoadingState } from '../components/StatePanel'
import { bugService } from '../services/bugService'
import { getApiErrorMessage } from '../utils/apiError'

const statuses = ['Open', 'In Progress', 'Resolved', 'Closed']
const severities = ['Low', 'Medium', 'High', 'Critical']
const categories = ['UI', 'Backend', 'Database', 'Authentication']

function FilterSelect({ label, allLabel, value, options, onChange }) {
  return (
    <label className="flex min-w-36 flex-col gap-1.5">
      <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
      >
        <option value="">{allLabel}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}

export default function BugsPage() {
  const [bugs, setBugs] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [severity, setSeverity] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadBugs = useCallback(async () => {
    setLoading(true)
    setError('')
    const params = {
      ...(search.trim() ? { search: search.trim() } : {}),
      ...(status ? { status } : {}),
      ...(severity ? { severity } : {}),
      ...(category ? { category } : {}),
    }
    try {
      const result = await bugService.list(params)
      setBugs(result.bugs)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [search, status, severity, category])

  useEffect(() => {
    const timeout = window.setTimeout(loadBugs, 250)
    return () => window.clearTimeout(timeout)
  }, [loadBugs])

  const clearFilters = () => {
    setSearch('')
    setStatus('')
    setSeverity('')
    setCategory('')
  }
  const hasFilters = Boolean(search || status || severity || category)

  return (
    <>
      <PageHeader
        eyebrow="Issue tracker"
        title="Bug reports"
        description="Search, filter, and manage the issues you’ve reported."
        action={<Button to="/bugs/new"><Plus className="h-4 w-4" aria-hidden="true" /> Create report</Button>}
      />

      <section className="mb-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.02] sm:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-end">
          <label className="flex-1">
            <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Search reports
            </span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search title or description…"
                className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
              />
            </span>
          </label>
          <div className="grid gap-3 sm:grid-cols-3">
            <FilterSelect label="Status" allLabel="All statuses" value={status} options={statuses} onChange={setStatus} />
            <FilterSelect label="Severity" allLabel="All severities" value={severity} options={severities} onChange={setSeverity} />
            <FilterSelect label="Category" allLabel="All categories" value={category} options={categories} onChange={setCategory} />
          </div>
        </div>
        <div className="mt-4 flex min-h-5 items-center justify-between border-t border-slate-100 pt-3">
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            {loading ? 'Updating results…' : `${bugs.length} ${bugs.length === 1 ? 'report' : 'reports'}`}
          </p>
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>
      </section>

      {loading ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white">
          <LoadingState label="Loading bug reports…" />
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-slate-200/80 bg-white">
          <ErrorState message={error} onRetry={loadBugs} />
        </div>
      ) : (
        <BugTable
          bugs={bugs}
          emptyTitle={hasFilters ? 'No matching reports' : 'No bug reports yet'}
          emptyDescription={hasFilters ? 'Try adjusting your search or filters.' : 'Create your first report to start tracking issues.'}
          emptyAction={!hasFilters && <Button to="/bugs/new"><Plus className="h-4 w-4" aria-hidden="true" /> Create report</Button>}
        />
      )}
    </>
  )
}
