import {
  Bot,
  Brain,
  Database,
  PlugZap,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import './Features.css'

// Chaque objet décrit une carte. C'est l'équivalent d'une liste de dictionnaires
// Python ou d'un tableau de structures C, avec le texte et l'icône associés.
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
    title: 'Enterprise security',
    description: 'Bank-level encryption and compliance with SOC2, GDPR, and HIPAA.',
    Icon: ShieldCheck,
  },
]

export default function Features() {
  return (
    <section className="features" id="features" aria-labelledby="features-title">
      <div className="features__container">
        {/* Le badge annonce le thème de la section avant le titre. */}
        <p className="features__eyebrow">
          <span aria-hidden="true">+</span>
          Features
          <span aria-hidden="true">+</span>
        </p>

        <h2 className="features__title" id="features-title">
          Everything You Need to Build
          <span>With powerful AI agents</span>
        </h2>

        {/* map() joue le rôle d'une boucle : un objet features devient une carte. */}
        <div className="features__grid">
          {features.map(({ title, description, Icon }) => (
            <article className="features__card" key={title}>
              <span className="features__icon">
                <Icon aria-hidden="true" />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
