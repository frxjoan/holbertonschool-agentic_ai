import {
  Bot,
  Brain,
  Database,
  PlugZap,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import FeatureCard from '../cards/FeatureCard.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

const features = [
  {
    title: 'Autonomous agents',
    description: 'Deploy self-sufficient AI agents that can work 24/7 without supervision.',
    Icon: Bot,
  },
  {
    title: 'Multi-step planning',
    description: 'Break down complex goals into actionable steps with intelligent planning.',
    Icon: Workflow,
  },
  {
    title: 'Advanced reasoning',
    description: 'Leverage state-of-the-art language models for intelligent decision-making.',
    Icon: Brain,
  },
  {
    title: 'Memory & context',
    description: 'Persistent memory allows agents to learn and improve over time.',
    Icon: Database,
  },
  {
    title: 'Tool integration',
    description: 'Connect to thousands of APIs and services seamlessly.',
    Icon: PlugZap,
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-level encryption and compliance with SOC2, GDPR, and HIPAA.',
    Icon: ShieldCheck,
  },
]

export default function Features() {
  return (
    <section className="scroll-mt-20 border-y border-slate-800 bg-black py-24" id="features-section" aria-labelledby="features-title">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionBadge className="mx-auto">
          Features
        </SectionBadge>

        <SectionTitle
          id="features-title"
          className="mx-auto mt-5 text-4xl font-black leading-none tracking-tight md:text-5xl"
          title="Everything You Need to Build"
          subtitle="With powerful AI agents"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}
