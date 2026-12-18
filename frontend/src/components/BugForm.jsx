import { AlertCircle, LoaderCircle } from 'lucide-react'
import { useState } from 'react'
import Button from './Button'
import FormField from './FormField'

const categories = ['UI', 'Backend', 'Database', 'Authentication']
const severities = ['Low', 'Medium', 'High', 'Critical']
const statuses = ['Open', 'In Progress', 'Resolved', 'Closed']

export default function BugForm({
  bug,
  onSubmit,
  submitLabel = 'Create report',
  submitting = false,
  error = '',
}) {
  const [values, setValues] = useState({
    title: bug?.title || '',
    description: bug?.description || '',
    category: bug?.category || 'UI',
    severity: bug?.severity || 'Medium',
    status: bug?.status || 'Open',
  })

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      category: values.category,
      severity: values.severity,
      ...(bug ? { status: values.status } : {}),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
      <FormField
        id="title"
        name="title"
        label="Title"
        placeholder="Briefly describe the issue"
        value={values.title}
        onChange={updateField}
        required
        maxLength={160}
      />
      <FormField
        as="textarea"
        id="description"
        name="description"
        label="Description"
        placeholder="What happened? Include steps to reproduce and expected behavior."
        value={values.description}
        onChange={updateField}
        required
        rows={5}
        className="min-h-32 resize-y leading-6"
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          as="select"
          id="category"
          name="category"
          label="Category"
          value={values.category}
          onChange={updateField}
        >
          {categories.map((category) => <option key={category}>{category}</option>)}
        </FormField>
        <FormField
          as="select"
          id="severity"
          name="severity"
          label="Severity"
          value={values.severity}
          onChange={updateField}
        >
          {severities.map((severity) => <option key={severity}>{severity}</option>)}
        </FormField>
      </div>
      {bug && (
        <FormField
          as="select"
          id="status"
          name="status"
          label="Status"
          value={values.status}
          onChange={updateField}
        >
          {statuses.map((status) => <option key={status}>{status}</option>)}
        </FormField>
      )}
      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
        <Button type="submit" disabled={submitting} className="min-w-36">
          {submitting && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {submitting ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
