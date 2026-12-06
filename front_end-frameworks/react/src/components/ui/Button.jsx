const variants = {
  primary:
    'inline-flex items-center gap-2 rounded-md bg-violet-500 px-4 py-2 text-sm font-semibold shadow-lg shadow-violet-500/40 transition-colors hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300',
  secondary:
    'rounded-md border border-slate-800 bg-slate-950 px-4 py-2 text-sm font-semibold transition-colors hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300',
  header:
    'rounded-md bg-violet-500 px-4 py-2 text-xs font-semibold shadow-lg shadow-violet-500/40 transition-colors hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300',
  form: 'w-full cursor-pointer rounded-md bg-violet-500 px-4 py-3 font-semibold shadow-lg shadow-violet-500/40 transition-colors hover:bg-violet-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 disabled:cursor-not-allowed disabled:opacity-50',
}

export default function Button({
  children,
  href,
  icon,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}) {
  const classes = `${variants[variant] ?? variants.primary} ${className}`.trim()
  const content = (
    <>
      {children}
      {icon}
    </>
  )

  if (href) {
    return (
      <a className={classes} href={href}>
        {content}
      </a>
    )
  }

  return (
    <button className={classes} disabled={disabled} type={type}>
      {content}
    </button>
  )
}
