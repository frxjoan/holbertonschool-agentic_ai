export default function StatCard({ value, label }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 shadow-xl shadow-slate-950/40">
      <dt className="text-2xl font-black text-violet-300 md:text-3xl">{value}</dt>
      <dd className="mt-1 text-xs text-slate-500">{label}</dd>
    </div>
  )
}
