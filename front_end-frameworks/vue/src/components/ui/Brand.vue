<script setup>
import { BrainCircuit } from 'lucide-vue-next'

const props = defineProps({
  title: {
    type: String,
    default: 'Agentic AI'
  },
  iconContainerClassName: {
    type: String,
    default: 'size-7'
  }
})
</script>

<template>
  <a
    href="#top"
    class="inline-flex shrink-0 items-center gap-2 rounded text-sm font-bold text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
    :aria-label="`${props.title} home`"
  >
    <span
      class="grid place-items-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40"
      :class="props.iconContainerClassName"
    >
      <BrainCircuit class="size-4" aria-hidden="true" />
    </span>

    <span>{{ props.title }}</span>
  </a>
</template>
