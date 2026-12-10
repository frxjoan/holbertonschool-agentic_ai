<script>
  import { BrainCircuit } from '@lucide/svelte'

  let {
    title = 'Agentic AI',
    iconContainerClassName = 'size-7'
  } = $props()
</script>

<a
  href="#top"
  class="inline-flex shrink-0 items-center gap-2 rounded text-sm font-bold text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
  aria-label={`${title} home`}
>
  <span
    class="grid place-items-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40 {iconContainerClassName}"
  >
    <BrainCircuit class="size-4" aria-hidden="true" />
  </span>

  <span>{title}</span>
</a>
