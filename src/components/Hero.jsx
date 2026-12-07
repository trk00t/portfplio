import { heroCapabilities, profile } from '../data/portfolioData'
import HeroCanvas from './HeroCanvas'
import { ArrowUpRightIcon, DownloadIcon, GithubIcon, MapPinIcon } from './Icons'
import MagneticLink from './MagneticLink'

const nameWords = profile.name.split(' ')

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-slate-800/70 pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <div className="aurora-blob aurora-a" />
        <div className="aurora-blob aurora-b" />
        <div className="aurora-blob aurora-c" />
      </div>
      <HeroCanvas />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="hero-rise mb-6 inline-flex flex-wrap items-center gap-3" style={{ '--d': '0ms' }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#0F172A]/80 px-3.5 py-1 text-xs font-medium text-slate-300 backdrop-blur-sm">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Available for projects
            </span>
            <span className="group/loc inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-slate-200">
              <MapPinIcon className="icon-spring h-3.5 w-3.5 text-sky-400 group-hover/loc:-translate-y-0.5 group-hover/loc:scale-110 group-hover/loc:drop-shadow-[0_0_8px_rgba(56,189,248,0.65)]" />
              {profile.location}
            </span>
          </div>

          <h1
            aria-label={profile.name}
            className="font-heading text-[2.75rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-slate-50 sm:text-7xl lg:text-8xl"
          >
            {nameWords.map((word, index) => (
              <span key={word} className="line-mask mr-[0.22em] last:mr-0" aria-hidden="true">
                <span className="line-reveal" style={{ '--d': `${150 + index * 130}ms` }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p
            className="hero-rise mt-5 font-heading text-lg font-semibold tracking-tight sm:text-2xl"
            style={{ '--d': '480ms' }}
          >
            <span className="shimmer-text">{profile.role}</span>
          </p>

          <p
            className="hero-rise mt-6 max-w-2xl text-base leading-[1.75] text-slate-400 sm:text-lg"
            style={{ '--d': '600ms' }}
          >
            I architect and ship production web platforms with Laravel, Filament, and React — from automated digital commerce systems with local and global payment rails to cross-platform applications and AI-assisted backoffices.
          </p>

          <div
            className="hero-rise mt-10 grid grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center"
            style={{ '--d': '720ms' }}
          >
            <MagneticLink
              href="#projects"
              strength={0.35}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 text-sm font-semibold text-slate-950 shadow-[0_8px_24px_-10px_rgba(56,189,248,0.6)] hover:bg-sky-300 hover:shadow-[0_12px_32px_-10px_rgba(56,189,248,0.85)]"
            >
              <span>View Projects</span>
              <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticLink>
            <MagneticLink
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              strength={0.35}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-5 text-sm font-semibold text-sky-300 backdrop-blur-sm hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-sky-100"
            >
              <DownloadIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </MagneticLink>
            <MagneticLink
              href="#contact"
              strength={0.3}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0F172A]/80 px-5 text-sm font-medium text-slate-100 backdrop-blur-sm hover:border-slate-700 hover:bg-slate-800/60"
            >
              <span>Contact</span>
            </MagneticLink>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group/gh inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium text-slate-400 transition-colors duration-200 hover:text-slate-50"
            >
              <GithubIcon className="icon-spring h-4 w-4 group-hover/gh:-rotate-12 group-hover/gh:scale-110 group-hover/gh:text-sky-400 group-hover/gh:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
              <span>github.com/trk00t</span>
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {heroCapabilities.map((item, index) => (
            <div
              key={item.label}
              className="hero-rise rounded-xl border border-slate-800/80 bg-[#0F172A]/60 px-4 py-4 backdrop-blur-sm transition-[translate,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-slate-700 hover:bg-[#0F172A]"
              style={{ '--d': `${860 + index * 80}ms` }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                {item.label}
              </p>
              <p className="mt-1 font-heading text-sm font-semibold text-slate-100">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
