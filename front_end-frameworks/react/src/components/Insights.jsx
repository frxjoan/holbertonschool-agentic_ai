import { ArrowUpRight } from 'lucide-react'
import './Insights.css'

// Chaque objet décrit une carte : catégorie, texte et photo associée.
// La première carte reçoit la classe wide pour occuper deux colonnes.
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

export default function Insights() {
  return (
    <section className="insights" id="insights" aria-labelledby="insights-title">
      <div className="insights__container">
        {/* Badge de catégorie placé au-dessus du titre, comme dans les sections voisines. */}
        <p className="insights__eyebrow">
          <span aria-hidden="true">+</span>
          Insights
          <span aria-hidden="true">+</span>
        </p>

        <h2 className="insights__title" id="insights-title">
          Explore Agentic AI
          <span>Through real-world scenes</span>
        </h2>

        {/* map transforme chaque entrée de la liste en une carte réutilisable. */}
        <div className="insights__grid">
          {insights.map((insight) => (
            <article
              className={`insights__card${insight.wide ? ' insights__card--wide' : ''}`}
              key={insight.title}
            >
              {/* L'image sert de décor ; le texte de la carte donne le contexte complet. */}
              <img className="insights__image" src={insight.image} alt={insight.alt} loading="lazy" />
              <div className="insights__shade" aria-hidden="true" />
              <div className="insights__content">
                <span className="insights__category">{insight.category}</span>
                <h3>{insight.title}</h3>
                <p>{insight.description}</p>
              </div>
              <ArrowUpRight className="insights__arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
