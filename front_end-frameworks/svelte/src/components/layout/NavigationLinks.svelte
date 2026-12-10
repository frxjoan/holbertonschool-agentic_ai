<script>
  let {
    links,
    className = '',
    onNavigate
  } = $props()
</script>

<ul class={className}>
  {#each links as link (link.href)}
    <li>
      <a
        class="block rounded py-2 transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        href={link.href}
        onclick={() => onNavigate?.()}
      >
        {link.label}
      </a>
    </li>
  {/each}
</ul>
