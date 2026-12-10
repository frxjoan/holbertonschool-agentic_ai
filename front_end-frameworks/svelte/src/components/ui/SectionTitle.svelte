<script>
  let {
    title,
    subtitle,
    id,
    as = 'h2',
    className = '',
    subtitleClassName = 'mt-2 block text-violet-300'
  } = $props()
</script>

<svelte:element this={as} class={className} {id}>
  {title}

  <span class={subtitleClassName}>
    {subtitle}
  </span>
</svelte:element>
