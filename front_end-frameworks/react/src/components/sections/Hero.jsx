import { ArrowRight } from 'lucide-react'
import StatCard from '../cards/StatCard.jsx'
import Button from '../ui/Button.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

const stats = [
  { value: '10K+', label: 'Active agents' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50M+', label: 'Tasks automated' },
  { value: '24/7', label: 'Support' },
]

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative isolate overflow-hidden border-b border-slate-800"
      aria-labelledby="hero-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"
      />

      <div className="mx-auto max-w-6xl px-6 py-16 gap-2 text-center">
        <SectionBadge className="mx-auto">
          The future of coding
        </SectionBadge>

        <SectionTitle
          id="hero-title"
          as="h1"
          className="mx-auto mt-6 max-w-4xl text-4xl font-black leading-[1.2] tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
          subtitleClassName="mt-2 block bg-gradient-to-r from-violet-300 to-violet-50 bg-clip-text text-transparent"
          title="Build smarter workflows"
          subtitle="with Agentic AI"
        />

        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-300 md:text-base">
          Create autonomous AI agents that think, plan, and execute complex tasks. Transform your
          business with intelligent automation.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            variant="primary"
            href="https://www.holbertonschool.fr/"
            icon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Start learning with Holberton School
          </Button>
          <Button variant="secondary" href="https://www.holbertonschool.fr/methodologie">
            Methodology
          </Button>
        </div>

        <dl
          className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-8 md:grid-cols-4"
          aria-label="Platform statistics"
        >
          {stats.map(({ value, label }) => (
            <StatCard key={label} value={value} label={label} />
          ))}
        </dl>
      </div>
    </section>
  )
}
