<script setup>
import { ArrowRight, Bot } from 'lucide-vue-next'

import Brand from './components/ui/Brand.vue'
import SocialLink from './components/ui/SocialLink.vue'
import SectionBadge from './components/ui/SectionBadge.vue'
import SectionTitle from './components/ui/SectionTitle.vue'
import Button from './components/ui/Button.vue'

import StatCard from './components/cards/StatCard.vue'
import FeatureCard from './components/cards/FeatureCard.vue'
import InsightCard from './components/cards/InsightCard.vue'

const insight = {
  category: 'Development',
  title: 'Autonomous development',
  description: 'AI agents can support complex workflows.',
  image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900',
  alt: 'Code displayed on a computer screen',
  wide: true
}
</script>

<template>
  <main id="top" class="min-h-screen bg-slate-950 p-8 text-slate-50">
    <div class="mx-auto max-w-4xl space-y-8">
      <Brand />

      <SocialLink
        label="GitHub"
        href="https://github.com/frxjoan"
        icon="bi-github"
      />

      <SectionBadge>
        Agentic AI
      </SectionBadge>

      <SectionTitle
        title="Component"
        subtitle="Testing"
        as="h1"
        class-name="text-4xl font-bold"
      />

      <dl>
        <StatCard
          value="99.9%"
          label="Uptime"
        />
      </dl>

      <FeatureCard
        title="Autonomous agents"
        description="Deploy self-sufficient AI agents."
        :icon="Bot"
      />

      <InsightCard :insight="insight" />

      <div class="flex flex-wrap gap-4">
        <Button>
          Explore

          <template #icon>
            <ArrowRight class="size-4" />
          </template>
        </Button>

        <Button
          variant="secondary"
          href="https://www.holbertonschool.fr/"
        >
          Holberton
        </Button>

        <Button variant="header">
          Join
        </Button>

        <Button variant="form" disabled>
          Send message
        </Button>
      </div>
    </div>
  </main>
</template>
