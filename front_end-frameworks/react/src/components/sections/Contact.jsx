import { useState } from 'react'
import {
  ArrowRight,
  FolderCode,
  Mail,
  MessageSquare,
  Sparkles,
  UserRound,
  UsersRound,
} from 'lucide-react'
import Button from '../ui/Button.jsx'
import SectionBadge from '../ui/SectionBadge.jsx'
import SectionTitle from '../ui/SectionTitle.jsx'

export default function Contact() {
  const [formValues, setFormValues] = useState({ name: '', email: '', message: '' })
  const [formStatus, setFormStatus] = useState('This demo form does not send messages.')
  const isFormComplete = Object.values(formValues).every((value) => value.trim())

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues((currentValues) => ({ ...currentValues, [name]: value }))
    setFormStatus('This demo form does not send messages.')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormStatus('No message was sent; this form is not connected to a delivery service.')
  }

  return (
    <section
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-slate-800 py-24"
      id="contact-section"
      aria-labelledby="contact-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30"
      />

      <div className="mx-auto max-w-6xl px-6 text-center">
        <SectionBadge
          className="mx-auto"
        >
          Start your AI journey
        </SectionBadge>
        <SectionTitle
          id="contact-title"
          className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-none tracking-tight md:text-5xl"
          subtitleClassName="mt-2 block bg-gradient-to-r from-violet-300 to-violet-50 bg-clip-text text-transparent"
          title="Ready to Explore"
          subtitle="Agentic AI?"
        />

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            variant="primary"
            href="https://www.holbertonschool.fr/rejoindre-lhippocamp"
            icon={<ArrowRight className="size-4" aria-hidden="true" />}
          >
            Enroll at Holberton School
          </Button>
          <Button variant="secondary" href="https://www.holbertonschool.fr/admission">
            Need more information?
          </Button>
        </div>

        <ul className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-center gap-4 text-xs text-slate-500 sm:flex-row sm:gap-6">
          <li className="flex items-center gap-2">
            <FolderCode className="size-4 text-violet-500" aria-hidden="true" />
            Project-based learning
          </li>
          <li className="flex items-center gap-2">
            <UsersRound className="size-4 text-violet-500" aria-hidden="true" />
            Peer learning environment
          </li>
          <li className="flex items-center gap-2">
            <Sparkles className="size-4 text-violet-500" aria-hidden="true" />
            AI-powered workflows
          </li>
        </ul>

        <form
          className="mx-auto mt-12 max-w-xl space-y-5 rounded-2xl border border-slate-800 bg-slate-950 p-5 text-left shadow-xl shadow-slate-950/40 sm:p-6"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
              htmlFor="name"
            >
              <UserRound className="size-4 text-violet-500" aria-hidden="true" />
              Full name
            </label>
            <input
              autoComplete="name"
              className="w-full rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              id="name"
              name="name"
              onChange={handleChange}
              placeholder="Your full name..."
              required
              type="text"
              value={formValues.name}
            />
          </div>

          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
              htmlFor="email"
            >
              <Mail className="size-4 text-violet-500" aria-hidden="true" />
              Email
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              id="email"
              name="email"
              onChange={handleChange}
              placeholder="you@example.com"
              required
              type="email"
              value={formValues.email}
            />
          </div>

          <div>
            <label
              className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300"
              htmlFor="message"
            >
              <MessageSquare className="size-4 text-violet-500" aria-hidden="true" />
              Message
            </label>
            <textarea
              className="min-h-32 w-full resize-y rounded-md border border-slate-800 bg-black px-4 py-2 text-slate-50 placeholder:text-slate-500 focus:border-violet-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
              id="message"
              name="message"
              onChange={handleChange}
              placeholder="Tell us about your project or learning goals!"
              required
              rows="4"
              value={formValues.message}
            />
          </div>

          <Button variant="form" disabled={!isFormComplete} type="submit">
            Submit demo form
          </Button>
          <p
            aria-atomic="true"
            aria-live="polite"
            className="text-center text-sm text-slate-400"
            role="status"
          >
            {formStatus}
          </p>
        </form>
      </div>
    </section>
  )
}
