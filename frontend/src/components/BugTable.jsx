import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatRelativeDate } from '../utils/format'
import SeverityBadge from './SeverityBadge'
import StatusBadge from './StatusBadge'
import { EmptyState } from './StatePanel'

export default function BugTable({ bugs = [], emptyTitle, emptyDescription, emptyAction }) {
  if (bugs.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
        <EmptyState
          title={emptyTitle || 'No bug reports yet'}
          description={emptyDescription || 'Create a report to keep track of issues that need attention.'}
          action={emptyAction}
        />
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.02]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead className="border-b border-slate-100 bg-slate-50/80">
            <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="px-5 py-3.5">Bug report</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Severity</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Reported</th>
              <th className="px-4 py-3.5"><span className="sr-only">Open report</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bugs.map((bug) => (
              <tr key={bug._id} className="group transition-colors hover:bg-slate-50/70">
                <td className="max-w-sm px-5 py-4">
                  <Link to={`/bugs/${bug._id}`} className="block">
                    <span className="block truncate text-sm font-semibold text-slate-800 group-hover:text-indigo-700">
                      {bug.title}
                    </span>
                    <span className="mt-1 block truncate text-xs text-slate-500">
                      {bug.description}
                    </span>
                  </Link>
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">{bug.category}</td>
                <td className="whitespace-nowrap px-4 py-4"><SeverityBadge severity={bug.severity} /></td>
                <td className="whitespace-nowrap px-4 py-4"><StatusBadge status={bug.status} /></td>
                <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-500">{formatRelativeDate(bug.createdAt)}</td>
                <td className="px-4 py-4 text-right">
                  <Link
                    to={`/bugs/${bug._id}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                    aria-label={`View ${bug.title}`}
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
