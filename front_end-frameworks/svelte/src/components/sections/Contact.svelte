<script>
  import {
    ArrowRight,
    FolderCode,
    Mail,
    MessageSquare,
    Sparkles,
    UserRound,
    UsersRound,
  } from '@lucide/svelte'

  import Button from '../ui/Button.svelte'
  import SectionBadge from '../ui/SectionBadge.svelte'
  import SectionTitle from '../ui/SectionTitle.svelte'
  import { isContactFormComplete } from '../../services/contact.js'

  let formValues = $state({
    name: '',
    email: '',
    message: '',
  })

  const initialStatus = 'This demo form does not send messages.'

  let formStatus = $state(initialStatus)

  let isFormComplete = $derived(
    isContactFormComplete(formValues)
  )

  function resetStatus() {
    formStatus = initialStatus
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!isFormComplete) return

    formStatus =
      'No message was sent; this form is not connected to a delivery service.'
  }
</script>

<section
  id="contact-section"
  class="relative isolate scroll-mt-20 overflow-hidden border-y border-slate-800 py-24"
  aria-labelledby="contact-title"
>
  <div
    aria-hidden="true"
    class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"
  ></div>

  <div
    aria-hidden="true"
    class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"
  ></div>

  <div class="mx-auto max-w-6xl px-6 text-center">
    <SectionBadge className="mx-auto">
      Start your AI journey
    </SectionBadge>

    <SectionTitle
      id="contact-title"
      className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-none tracking-tight md:text-5xl"
      subtitleClassName="mt-2 block bg-gradient-to-r from-violet-300 to-violet-50 bg-clip-text text-transparent"
      title="Ready to Explore"
      subtitle="Agentic AI?"
    />

    <div class="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Button
        variant="primary"
        href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
      >
        Enroll at Holberton School

        {#snippet icon()}
          <ArrowRight class="size-4" aria-hidden="true" />
        {/snippet}
      </Button>

      <Button
        variant="secondary"
        href="https://www.holbertonschool.fr/admission"
      >
        Need more information?
      </Button>
    </div>

    <ul class="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-center gap-4 text-xs text-slate-500 sm:flex-row sm:gap-6">
      <li class="flex items-center gap-2">
        <FolderCode class="size-4 text-violet-500" aria-hidden="true" />
        Project-based learning
      </li>

      <li class="flex items-center gap-2">
        <UsersRound class="size-4 text-violet-500" aria-hidden="true" />
        Peer learning environment
      </li>

      <li class="flex items-center gap-2">
        <Sparkles class="size-4 text-violet-500" aria-hidden="true" />
        AI-powered workflows
      </li>
    </ul>

    <form
      class="mx-auto mt-12 max-w-xl space-y-5 rounded-2xl border border-slate-800 bg-slate-950 p-5 text-left shadow-xl shadow-slate-950/40 sm:p-6"
      onsubmit={handleSubmit}
    >
      <div>
        <label
          for="name"
          class="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
        >
          <UserRound class="size-4 text-violet-500" aria-hidden="true" />
          Full name
        </label>

        <input
          id="name"
          bind:value={formValues.name}
          name="name"
          type="text"
          autocomplete="name"
          placeholder="Your full name..."
          required
          class="w-full rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          oninput={resetStatus}
        />
      </div>

      <div>
        <label
          for="email"
          class="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
        >
          <Mail class="size-4 text-violet-500" aria-hidden="true" />
          Email address
        </label>

        <input
          id="email"
          bind:value={formValues.email}
          name="email"
          type="email"
          autocomplete="email"
          placeholder="you@example.com"
          required
          class="w-full rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          oninput={resetStatus}
        />
      </div>

      <div>
        <label
          for="message"
          class="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
        >
          <MessageSquare class="size-4 text-violet-500" aria-hidden="true" />
          Message
        </label>

        <textarea
          id="message"
          bind:value={formValues.message}
          name="message"
          placeholder="Tell us about your project or learning goals!"
          required
          rows="4"
          class="min-h-32 w-full resize-y rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          oninput={resetStatus}
        ></textarea>
      </div>

      <Button
        variant="form"
        type="submit"
        disabled={!isFormComplete}
      >
        Submit demo form
      </Button>

      <p
        aria-atomic="true"
        aria-live="polite"
        class="text-center text-sm text-slate-400"
        role="status"
      >
        {formStatus}
      </p>
    </form>
  </div>
</section>
