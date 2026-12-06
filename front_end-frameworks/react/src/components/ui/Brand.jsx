import { BrainCircuit } from 'lucide-react'

export default function Brand({
  title = 'Agentic AI',
  iconContainerClassName = 'size-7',
}) {
  return (
    <a
      href="#top"
      className="inline-flex shrink-0 items-center gap-2 rounded text-sm font-bold text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
      aria-label={`${title} home`}
    >
      <span
        className={`grid ${iconContainerClassName} place-items-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40`}
      >
        <BrainCircuit className="size-4" aria-hidden="true" />
      </span>
      <span>{title}</span>
    </a>
  )
}
