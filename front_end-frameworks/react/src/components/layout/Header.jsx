import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Brand from '../ui/Brand.jsx'
import Button from '../ui/Button.jsx'

const headerLinks = [
  { label: 'About', href: '#about-section' },
  { label: 'Features', href: '#features-section' },
  { label: 'Insights', href: '#insights-section' },
  { label: 'Contact', href: '#contact-section' },
]

function NavigationLinks({ className, onNavigate }) {
  return (
    <ul className={className}>
      {headerLinks.map((link) => (
        <li key={link.href}>
          <a
            className="block rounded py-2 transition-colors hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
            href={link.href}
            onClick={onNavigate}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 py-1 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-2">
        <Brand />
        <div className="flex items-center gap-3 md:gap-8">
          <nav className="hidden md:block" aria-label="Primary navigation">
            <NavigationLinks className="flex items-center gap-8 text-xs text-slate-400" />
          </nav>

          <Button variant="header" href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
            Enroll now
          </Button>

          <button
            aria-controls="mobile-primary-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="grid size-10 place-items-center rounded-md border border-slate-800 text-slate-300 transition-colors hover:bg-slate-900 hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 md:hidden"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            {isMobileMenuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        aria-label="Primary navigation"
        className={`${isMobileMenuOpen ? 'block' : 'hidden'} border-t border-slate-800 px-6 py-3 md:hidden`}
        id="mobile-primary-navigation"
      >
        <NavigationLinks
          className="flex flex-col gap-1 text-sm text-slate-300"
          onNavigate={() => setIsMobileMenuOpen(false)}
        />
      </nav>
    </header>
  )
}
