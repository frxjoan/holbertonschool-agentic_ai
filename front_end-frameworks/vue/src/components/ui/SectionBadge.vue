<script setup>
const props = defineProps({
  className: {
    type: String,
    default: ''
  }
})

const baseClassName =
  'inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300'
</script>

<template>
  <p :class="[baseClassName, props.className]">
    <span aria-hidden="true">✦</span>

    <slot />

    <span aria-hidden="true">✦</span>
  </p>
</template>
