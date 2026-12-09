<script setup>
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'

const agentSteps = [
  {
    title: 'Understand the goal',
    description: "The agent interprets the user's objective and identifies what needs to be achieved.",
  },
  {
    title: 'Plan the steps',
    description: 'It breaks the objective into smaller actions and selects the most relevant path.',
  },
  {
    title: 'Use tools and data',
    description: 'It can interact with APIs, databases, files, interfaces, or other services to complete tasks.',
  },
  {
    title: 'Evaluate and adapt',
    description: 'It checks results, corrects mistakes, and adjusts the next action when needed.',
  },
]
</script>

<template>
  <section
    id="about-section"
    class="scroll-mt-20 bg-black py-24"
    aria-labelledby="about-title"
  >
    <div class="mx-auto max-w-6xl px-6 text-center">
      <SectionBadge class-name="mx-auto">
        What is Agentic AI?
      </SectionBadge>

      <SectionTitle
        id="about-title"
        class-name="mx-auto mt-5 text-4xl font-black leading-none tracking-tight md:text-5xl"
        title="AI that does more than answer"
        subtitle="It acts with purpose"
      />

      <p class="mx-auto mt-6 max-w-3xl text-sm leading-6 text-slate-300 md:text-base">
        Agentic AI refers to artificial intelligence systems designed to pursue
        goals, make decisions, use tools, and adapt their actions across multiple
        steps. Instead of only responding to a single prompt, an AI agent can
        break down a task, plan a strategy, execute actions, evaluate results,
        and continue until the objective is reached.
      </p>

      <div class="mx-auto mt-12 grid max-w-5xl items-center gap-8 text-left md:grid-cols-[0.9fr_1.1fr]">
        <article
          class="rounded-xl border border-slate-800 bg-slate-950 p-6 shadow-xl shadow-slate-950/40"
          aria-label="Traditional AI compared with Agentic AI"
        >
          <div class="border-b border-slate-800 pb-4">
            <h3 class="text-lg font-bold">Traditional AI</h3>

            <p class="mt-3 text-sm leading-6 text-slate-300">
              Responds to direct instructions, generates content, answers questions,
              or analyzes information within a limited interaction.
            </p>
          </div>

          <div class="pt-4">
            <h3 class="text-lg font-bold text-violet-300">
              Agentic AI
            </h3>

            <p class="mt-3 text-sm leading-6 text-slate-300">
              Understands a goal, chooses actions, uses external tools,
              follows a plan, and adjusts its behavior based on feedback.
            </p>
          </div>
        </article>

        <ol class="relative space-y-6 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-violet-500/40 before:content-['']">
          <li
            v-for="(step, index) in agentSteps"
            :key="step.title"
            class="relative flex gap-4"
          >
            <span class="z-10 grid size-8 shrink-0 place-items-center rounded-full bg-violet-500 text-sm font-bold text-white shadow-md shadow-violet-500/40">
              {{ index + 1 }}
            </span>

            <div>
              <h3 class="text-base font-bold">{{ step.title }}</h3>

              <p class="mt-1 text-sm leading-6 text-slate-400">
                {{ step.description }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
