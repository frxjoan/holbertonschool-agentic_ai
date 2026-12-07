<script setup>
import { Check } from 'lucide-vue-next'
</script>

<template>
  <main class="min-h-screen bg-slate-50 px-6 py-8 text-slate-900 sm:px-10">
    <div class="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
      <header class="flex items-center justify-between border-b border-slate-200 pb-5">
        <div class="flex items-center gap-3">
          <span class="grid size-10 place-items-center rounded-lg bg-emerald-700 text-white">
            <i class="bi bi-bootstrap-fill text-xl" aria-hidden="true"></i>
          </span>
          <span class="text-sm font-semibold tracking-wide">FRAMEWORKS / VUE</span>
        </div>
        <span class="hidden text-xs font-medium uppercase text-slate-500 sm:block">Configuration check</span>
      </header>

      <section class="grid flex-1 items-center gap-12 py-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p class="mb-5 text-sm font-semibold uppercase text-emerald-800">Temporary homepage</p>
          <h1 class="max-w-xl text-5xl font-bold leading-tight sm:text-6xl">
            Vue is ready<br />
            <span class="text-emerald-700">to build.</span>
          </h1>
          <h2 class="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Tailwind CSS, Lucide Vue, Bootstrap Icons, and the development toolchain are connected.
          </h2>
        </div>

        <aside class="border-l-2 border-emerald-600 bg-white p-7 shadow-sm sm:p-9">
          <div class="mb-6 flex size-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <Check :size="24" :stroke-width="2.5" aria-hidden="true" />
          </div>
          <p class="text-xs font-semibold uppercase text-slate-500">Status</p>
          <p class="mt-2 text-2xl font-semibold">All systems go</p>
          <p class="mt-3 text-sm leading-6 text-slate-600">
            This page confirms that the Vue app renders with its configured icon and styling libraries.
          </p>
        </aside>
      </section>

      <footer class="border-t border-slate-200 pt-4 text-xs text-slate-500">
        Front-end frameworks curriculum
      </footer>
    </div>
  </main>
</template>
