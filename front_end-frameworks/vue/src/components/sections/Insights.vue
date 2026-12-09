<script setup>
import InsightCard from '../cards/InsightCard.vue'
import SectionBadge from '../ui/SectionBadge.vue'
import SectionTitle from '../ui/SectionTitle.vue'

const insights = [
  {
    category: 'Development',
    title: 'Autonomous development',
    description: 'AI agents can generate code, debug issues, write documentation, and support developers across complex workflows.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=85',
    alt: 'Code displayed on a computer screen',
    wide: true,
  },
  {
    category: 'Collaboration',
    title: 'Human-AI collaboration',
    description: 'Agents help teams move faster while humans define goals, validate decisions, and keep creative control.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85',
    alt: 'Colleagues collaborating around a table',
  },
  {
    category: 'Analytics',
    title: 'Data-driven decisions',
    description: 'AI agents can analyze large datasets, detect patterns, and support smarter technical and business decisions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85',
    alt: 'Analytics charts displayed on a laptop',
  },
  {
    category: 'Productivity',
    title: 'Workflow automation',
    description: 'Agents can connect tools, execute repetitive tasks, and automate multi-step processes across modern teams.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
    alt: 'Digital network visualization across the globe',
  },
  {
    category: 'Creation',
    title: 'Creative systems',
    description: 'AI agents can assist with design, content generation, prototyping, and creative exploration at scale.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85',
    alt: 'Colorful creative workspace with art materials',
  },
]
</script>

<template>
  <section
    id="insights-section"
    class="scroll-mt-20 bg-black py-24"
    aria-labelledby="insights-title"
  >
    <div class="mx-auto max-w-6xl px-6 text-center">
      <SectionBadge class-name="mx-auto">
        Insights
      </SectionBadge>

      <SectionTitle
        id="insights-title"
        class-name="mx-auto mt-5 text-4xl font-black leading-none tracking-tight md:text-5xl"
        title="Explore Agentic AI"
        subtitle="Through real-world scenes"
      />

      <div class="mt-12 grid gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
        <InsightCard
          v-for="insight in insights"
          :key="insight.title"
          :insight="insight"
        />
      </div>
    </div>
  </section>
</template>
