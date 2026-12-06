import { ArrowUpRight } from 'lucide-react'

export default function InsightCard({ insight }) {
  const { category, title, description, image, alt, wide } = insight

  return (
    <article
      className={`group relative min-h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 ${wide ? 'sm:col-span-2' : ''}`}
    >
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
        src={image}
        alt={alt}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-end p-5">
        <span className="mb-2 w-fit rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
          {category}
        </span>
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
      </div>
      <ArrowUpRight className="absolute right-6 top-6 size-5 text-slate-50" aria-hidden="true" />
    </article>
  )
}
