<script setup>
  const props = defineProps({
    label: {
      type: String,
      required: true
    },
    href: {
      type: String,
      required: true
    },
    icon: {
      type: String,
      required: true
    }
  })
</script>

<template>
    <a
        :aria-label="props.label"
        class="rounded text-lg text-slate-400 transition-colors hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        :href="props.href"
    >
        <i class="bi" :class="props.icon" aria-hidden="true"/>
    </a>
</template>
