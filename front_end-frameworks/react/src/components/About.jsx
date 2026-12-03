import { ArrowRight } from 'lucide-react'
import './About.css'

// Les étapes sont des données, comme une liste de dictionnaires Python.
// map() transforme chaque donnée en ligne visible dans la timeline.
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

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__container">
        {/* Le petit badge donne le sujet de la section avant le titre principal. */}
        <p className="about__eyebrow">
          <ArrowRight aria-hidden="true" />
          What is Agentic AI?
          <ArrowRight aria-hidden="true" />
        </p>

        <h2 className="about__title" id="about-title">
          AI that does more than answer
          <span>It acts with purpose</span>
        </h2>

        <p className="about__intro">
          Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions,
          use tools, and adapt their actions across multiple steps. Instead of only responding to a
          single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate
          results, and continue until the objective is reached.
        </p>

        <div className="about__details">
          {/* La carte compare deux concepts dans un seul panneau. */}
          <article className="about__comparison" aria-label="Traditional AI compared with Agentic AI">
            <div className="about__comparison-item">
              <h3>Traditional AI</h3>
              <p>
                Responds to direct instructions, generates content, answers questions, or analyzes
                information within a limited interaction.
              </p>
            </div>
            <div className="about__comparison-item about__comparison-item--agentic">
              <h3>Agentic AI</h3>
              <p>
                Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts
                its behavior based on feedback.
              </p>
            </div>
          </article>

          {/* Une liste ordonnée donne aux lecteurs d'écran le nombre et l'ordre des étapes. */}
          <ol className="about__steps">
            {agentSteps.map((step) => (
              <li className="about__step" key={step.title}>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
