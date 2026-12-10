<script>
  import { ArrowUpRight } from '@lucide/svelte'

  let { insight } = $props()
</script>

<article
  class="group relative min-h-64 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 {insight.wide ? 'sm:col-span-2' : ''}"
>
  <img
    class="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
    src={insight.image}
    alt={insight.alt}
    loading="lazy"
  />

  <div
    class="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"
    aria-hidden="true"
  ></div>

  <div class="absolute inset-0 flex flex-col justify-end p-5">
    <span class="mb-2 w-fit rounded-full border border-violet-500/20 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-300">
      {insight.category}
    </span>

    <h3 class="text-lg font-bold">
      {insight.title}
    </h3>

    <p class="mt-2 text-sm leading-6 text-slate-300">
      {insight.description}
    </p>
  </div>

  <ArrowUpRight
    class="absolute right-6 top-6 size-5 text-slate-50"
    aria-hidden="true"
  />
</article>
