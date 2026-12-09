<script setup>
const props = defineProps({
  value: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="rounded-xl border border-slate-800 bg-slate-950/80 p-4 shadow-xl shadow-slate-950/40">
    <dt class="text-2xl font-black text-violet-300 md:text-3xl">
      {{ props.value }}
    </dt>

    <dd class="mt-1 text-xs text-slate-500">
      {{ props.label }}
    </dd>
  </div>
</template>
