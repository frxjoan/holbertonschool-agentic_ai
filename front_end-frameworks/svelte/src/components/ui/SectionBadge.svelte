<script>
  let { className = '', children } = $props()

  const baseClassName =
    'inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-300'
</script>

<p class="{baseClassName} {className}">
  <span aria-hidden="true">✦</span>

  {@render children?.()}

  <span aria-hidden="true">✦</span>
</p>
