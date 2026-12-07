import { navItems, profile } from '../data/portfolioData'
import { ArrowUpIcon, GithubIcon, MailIcon, WhatsappIcon } from './Icons'
import MagneticLink from './MagneticLink'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-slate-800/80 bg-[#030712]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-heading text-sm font-semibold text-slate-100">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {profile.role} · {profile.location} · &copy; {year}
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-6" aria-label="Footer Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-slate-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MagneticLink
            href={`mailto:${profile.email}`}
            strength={0.42}
            className="group flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] text-slate-300 hover:border-sky-400/50 hover:text-sky-400 hover:shadow-[0_0_16px_-4px_rgba(56,189,248,0.5)]"
            aria-label="Email Tarek Gousmi"
          >
            <MailIcon className="icon-spring h-4 w-4 group-hover:-rotate-6 group-hover:scale-110" />
          </MagneticLink>
          <MagneticLink
            href={profile.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.42}
            className="group flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] text-slate-300 hover:border-emerald-400/50 hover:text-emerald-400 hover:shadow-[0_0_16px_-4px_rgba(52,211,153,0.5)]"
            aria-label="WhatsApp Tarek Gousmi"
          >
            <WhatsappIcon className="icon-spring h-4 w-4 group-hover:-rotate-6 group-hover:scale-110" />
          </MagneticLink>
          <MagneticLink
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.42}
            className="group flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] text-slate-300 hover:border-slate-600 hover:text-slate-100 hover:shadow-[0_0_16px_-4px_rgba(148,163,184,0.45)]"
            aria-label="GitHub Tarek Gousmi"
          >
            <GithubIcon className="icon-spring h-4 w-4 group-hover:-rotate-12 group-hover:scale-110" />
          </MagneticLink>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0F172A] px-3 text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
          >
            <ArrowUpIcon className="icon-spring h-3.5 w-3.5 group-hover:-translate-y-0.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
