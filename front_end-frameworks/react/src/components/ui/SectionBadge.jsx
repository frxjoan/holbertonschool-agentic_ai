const baseClassName =
  'inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300'

export default function SectionBadge({ children, className = '' }) {
  return (
    <p className={`${baseClassName} ${className}`.trim()}>
      <span aria-hidden="true">✦</span>
      {children}
      <span aria-hidden="true">✦</span>
    </p>
  )
}
