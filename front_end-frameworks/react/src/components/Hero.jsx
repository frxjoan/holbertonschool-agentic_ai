import { ArrowRight, Sparkles } from 'lucide-react'
import './Hero.css'

// Les chiffres sont des données ; le JSX les transforme en cartes avec map().
const stats = [
  { value: '10K+', label: 'Active agents' },
  { value: '99.9%', label: 'Uptime' },
  { value: '50M+', label: 'Tasks automated' },
  { value: '24/7', label: 'Support' },
]

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        {/* Badge court placé avant le titre pour annoncer la promesse de la page. */}
        <p className="hero__eyebrow">
          <Sparkles aria-hidden="true" />
          <span>The future of coding</span>
          <Sparkles aria-hidden="true" />
        </p>

        {/* Le dégradé distingue la seconde partie du titre comme sur la maquette. */}
        <h1 className="hero__title" id="hero-title">
          Build smarter workflows
          <span>with Agentic AI</span>
        </h1>

        <p className="hero__description">
          Create autonomous AI agents that think, plan, and execute complex tasks.
          Transform your business with intelligent automation.
        </p>

        {/* Deux liens d'action : le premier est visuellement prioritaire. */}
        <div className="hero__actions">
          <a className="hero__button hero__button--primary" href="#inscription">
            Start learning with Holberton School
            <ArrowRight aria-hidden="true" />
          </a>
          <a className="hero__button hero__button--secondary" href="#demo">
            Methodology
          </a>
        </div>

        {/* Une liste de données permet de garder les quatre cartes cohérentes. */}
        <dl className="hero__stats" aria-label="Platform statistics">
          {stats.map((stat) => (
            <div className="hero__stat" key={stat.label}>
              <dt>{stat.value}</dt>
              <dd>{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}