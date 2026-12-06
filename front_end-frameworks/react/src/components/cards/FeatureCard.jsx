export default function FeatureCard({ title, description, Icon }) {
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-left shadow-xl shadow-slate-950/40">
      <span className="mb-3 grid size-6 place-items-center rounded-lg bg-violet-500 text-white shadow-lg shadow-violet-500/40">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <h3 className="text-xs font-bold">{title}</h3>
      <p className="mt-1 text-xs leading-4 text-slate-400">{description}</p>
    </article>
  )
}
