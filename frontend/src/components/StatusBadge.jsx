const styles = {
  Open: 'bg-sky-50 text-sky-700 ring-sky-600/15',
  'In Progress': 'bg-amber-50 text-amber-700 ring-amber-600/15',
  Resolved: 'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  Closed: 'bg-slate-100 text-slate-600 ring-slate-500/15',
}

export default function StatusBadge({ status = 'Open' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status] || styles.Open}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
