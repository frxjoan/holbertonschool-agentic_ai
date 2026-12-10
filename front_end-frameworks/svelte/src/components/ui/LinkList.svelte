<script>
  let { title, links } = $props()
</script>

<nav aria-label={title}>
  <h2 class="font-bold">
    {title}
  </h2>

  <ul class="mt-4 space-y-3 text-sm text-slate-400">
    {#each links as link (link.label)}
      <li>
        <a
          class="rounded transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          href={link.href}
        >
          {link.label}
        </a>
      </li>
    {/each}
  </ul>
</nav>
