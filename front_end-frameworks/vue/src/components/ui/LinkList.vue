<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  links: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <nav :aria-label="props.title">
    <h2 class="font-bold">
      {{ props.title }}
    </h2>

    <ul class="mt-4 space-y-3 text-sm text-slate-400">
      <li v-for="link in props.links" :key="link.label">
        <a
          class="rounded transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          :href="link.href"
        >
          {{ link.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>
