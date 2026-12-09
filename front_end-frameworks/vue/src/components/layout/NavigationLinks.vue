
<script setup>
const props = defineProps({
  links: {
    type: Array,
    required: true,
  },
  className: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['navigate'])
</script>

<template>
  <ul :class="props.className">
    <li
      v-for="link in props.links"
      :key="link.href"
    >
      <a
        class="block rounded py-2 transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        :href="link.href"
        @click="emit('navigate')"
      >
        {{ link.label }}
      </a>
    </li>
  </ul>
</template>
