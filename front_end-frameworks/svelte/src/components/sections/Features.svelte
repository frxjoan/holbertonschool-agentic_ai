<script>
  import {
    Bot,
    Brain,
    Database,
    PlugZap,
    ShieldCheck,
    Workflow,
  } from '@lucide/svelte'

  import FeatureCard from '../cards/FeatureCard.svelte'
  import SectionBadge from '../ui/SectionBadge.svelte'
  import SectionTitle from '../ui/SectionTitle.svelte'

  const features = [
    {
      title: 'Autonomous agents',
      description: 'Deploy self-sufficient AI agents that can work 24/7 without supervision.',
      icon: Bot,
    },
    {
      title: 'Multi-step planning',
      description: 'Break down complex goals into actionable steps with intelligent planning.',
      icon: Workflow,
    },
    {
      title: 'Advanced reasoning',
      description: 'Leverage state-of-the-art language models for intelligent decision-making.',
      icon: Brain,
    },
    {
      title: 'Memory & context',
      description: 'Persistent memory allows agents to learn and improve over time.',
      icon: Database,
    },
    {
      title: 'Tool integration',
      description: 'Connect to thousands of APIs and services seamlessly.',
      icon: PlugZap,
    },
    {
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance with SOC2, GDPR, and HIPAA.',
      icon: ShieldCheck,
    },
  ]
</script>

<section
  id="features-section"
  class="scroll-mt-20 border-y border-slate-800 bg-black py-24"
  aria-labelledby="features-title"
>
  <div class="mx-auto max-w-6xl px-6 text-center">
    <SectionBadge className="mx-auto">
      Features
    </SectionBadge>

    <SectionTitle
      id="features-title"
      className="mx-auto mt-5 text-4xl font-black leading-none tracking-tight md:text-5xl"
      title="Everything You Need to Build"
      subtitle="With powerful AI agents"
    />

    <div class="mt-12 grid gap-8 md:grid-cols-3">
      {#each features as feature (feature.title)}
        <FeatureCard
          title={feature.title}
          description={feature.description}
          icon={feature.icon}
        />
      {/each}
    </div>
  </div>
</section>
