<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  id: String,
  as: {
    type: String,
    default: 'h2'
  },
  className: String,
  subtitleClassName: {
    type: String,
    default: 'mt-2 block text-violet-300'
  }
})
</script>

<template>
  <component
    :is="props.as"
    :class="props.className"
    :id="props.id"
  >
    {{ props.title }}

    <span :class="props.subtitleClassName">
      {{ props.subtitle }}
    </span>
  </component>
</template>
