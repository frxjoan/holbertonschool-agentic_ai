export default function SocialLink({ label, href, icon }) {
  return (
    <a
      aria-label={label}
      className="rounded text-lg text-slate-400 transition-colors hover:text-violet-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
      href={href}
    >
      <i className={`bi ${icon}`} aria-hidden="true" />
    </a>
  )
}
