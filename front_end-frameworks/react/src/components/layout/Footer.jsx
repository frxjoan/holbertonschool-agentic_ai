import Brand from '../ui/Brand.jsx'
import SocialLink from '../ui/SocialLink.jsx'

const navigationLinks = [
  { label: 'Hero section', href: '#hero-section' },
  { label: 'About', href: '#about-section' },
  { label: 'Features', href: '#features-section' },
  { label: 'Insights', href: '#insights-section' },
  { label: 'Contact', href: '#contact-section' },
]

const schoolLinks = [
  { label: 'About', href: 'https://www.holbertonschool.fr/' },
  { label: 'Methodology', href: 'https://www.holbertonschool.fr/methodologie' },
  { label: 'Story', href: 'https://www.holbertonschool.fr/a-propos' },
  { label: 'Agenda', href: 'https://www.holbertonschool.fr/agenda?campus=France' },
]

const curriculumLinks = [
  {
    label: 'Bachelor',
    href: 'https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering',
  },
  {
    label: 'Program',
    href: 'https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme',
  },
]

const socialLinks = [
  { label: 'Instagram', icon: 'bi-instagram', href: 'https://www.instagram.com/holbertonfrance/' },
  { label: 'TikTok', icon: 'bi-tiktok', href: 'https://www.tiktok.com/@holbertonfrance' },
  { label: 'X', icon: 'bi-twitter-x', href: 'https://x.com/HolbertonFRA' },
  { label: 'YouTube', icon: 'bi-youtube', href: 'https://www.youtube.com/@HolbertonFrance' },
]

function LinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-bold">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm text-slate-400">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              className="rounded transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
              href={href}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand />
          <p className="mt-3 max-w-xs text-xs leading-5 text-slate-400">
            Explore the future of development with Agentic AI.
          </p>
          <ul className="mt-4 flex gap-3">
            {socialLinks.map(({ label, icon, href }) => (
              <li key={label}>
                <SocialLink label={label} href={href} icon={icon} />
              </li>
            ))}
          </ul>
        </div>

        <LinkList title="Navigation" links={navigationLinks} />
        <LinkList title="Holberton School" links={schoolLinks} />
        <LinkList title="Curriculum" links={curriculumLinks} />
      </div>

      <div className="mx-auto mt-8 flex max-w-5xl flex-col gap-3 border-t border-slate-800 px-5 pt-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()}{' '}
          <a
            className="rounded hover:text-slate-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            href="https://github.com/fchavonet"
          >
            Fabien Chavonet
          </a>
        </p>
        <p>Built for the Holberton School Front-end Frameworks curriculum.</p>
      </div>
    </footer>
  )
}
