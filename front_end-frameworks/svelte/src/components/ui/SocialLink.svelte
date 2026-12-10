<script>
  let { label, href, icon } = $props()
</script>

<a
  aria-label={label}
  class="rounded text-lg text-slate-400 transition-colors hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
  href={href}
>
  <i class="bi {icon}" aria-hidden="true"></i>
</a>
