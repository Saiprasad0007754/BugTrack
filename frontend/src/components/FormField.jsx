export default function FormField({
  label,
  id,
  error,
  as = 'input',
  children,
  className = '',
  ...props
}) {
  const Control = as
  const controlProps = {
    id,
    className: `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 ${
      error ? 'border-rose-300' : 'border-slate-200'
    } ${className}`,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    ...props,
  }

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {as === 'input' ? (
        <input {...controlProps} />
      ) : (
        <Control {...controlProps}>{children}</Control>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}
