<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: [Object, Function],
    required: true
  }
})
</script>

<template>
  <article class="rounded-2xl border border-slate-800 bg-slate-950 p-6 text-left shadow-xl shadow-slate-950/40">
    <span class="mb-3 grid size-6 place-items-center rounded-lg bg-violet-500 text-white shadow-lg shadow-violet-500/40">
      <component
        :is="props.icon"
        class="size-4"
        aria-hidden="true"
      />
    </span>

    <h3 class="text-xs font-bold">
      {{ props.title }}
    </h3>

    <p class="mt-1 text-xs leading-4 text-slate-400">
      {{ props.description }}
    </p>
  </article>
</template>
