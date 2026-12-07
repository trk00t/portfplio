import { flagshipProject, secondaryProjects } from '../data/portfolioData'
import { ArrowUpRightIcon, CheckIcon, TerminalIcon } from './Icons'
import MagneticLink from './MagneticLink'
import ProjectPreview from './ProjectPreview'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Selected Work
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Production Systems &amp; Platforms
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Ordered by production impact — from multi-tenant digital commerce infrastructure to cross-platform apps and AI recruitment tools.
          </p>
        </Reveal>

        <SpotlightCard
          as="article"
          featured
          revealDelay={80}
          wrapperClassName="mt-12"
          className="rounded-3xl border border-sky-400/20 bg-linear-to-b from-[#0F172A] to-[#0B1220] shadow-[0_30px_80px_-40px_rgba(56,189,248,0.35)] ring-1 ring-white/[0.03]"
          contentClassName="relative z-10 flex flex-col"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-linear-to-r from-transparent via-sky-400/60 to-transparent" aria-hidden="true" />
          <ProjectPreview
            featured
            src={flagshipProject.image}
            title={flagshipProject.title}
            subtitle="Store-as-a-Service & Digital E-Commerce"
            displayUrl={flagshipProject.displayUrl}
            badge={flagshipProject.badge}
            stack={flagshipProject.stack}
          />

          <div className="relative p-6 sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -top-24 right-0 h-64 w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.08),transparent_70%)]" aria-hidden="true" />
            <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300">
                      {flagshipProject.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      Store-as-a-Service &amp; Digital E-Commerce
                    </span>
                  </div>

                  <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-heading text-3xl font-extrabold tracking-[-0.03em] text-slate-50 sm:text-4xl">
                      {flagshipProject.title}
                    </h3>
                    <MagneticLink
                      href={flagshipProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      strength={0.32}
                      className="group inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg bg-sky-400 px-4 text-xs font-semibold text-slate-950 shadow-[0_6px_20px_-8px_rgba(56,189,248,0.65)] hover:bg-sky-300 sm:w-auto"
                    >
                      <span>Visit {flagshipProject.displayUrl}</span>
                      <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </MagneticLink>
                  </div>

                  <p className="mt-5 text-base leading-[1.75] text-slate-300">
                    {flagshipProject.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {flagshipProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="group/hl flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-slate-100"
                      >
                        <span className="icon-spring mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-sky-400/25 bg-sky-400/10 text-sky-400 group-hover/hl:scale-110 group-hover/hl:border-sky-400/60 group-hover/hl:bg-sky-400/20 group-hover/hl:shadow-[0_0_12px_-2px_rgba(56,189,248,0.6)]">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-800/80 pt-6">
                  {flagshipProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#030712] px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="group/arch flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#030712] p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                      <TerminalIcon className="icon-spring h-4 w-4 text-sky-400 group-hover/arch:scale-110 group-hover/arch:drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]" />
                      <span>Platform Architecture</span>
                    </div>
                    <span className="text-xs font-medium text-emerald-400">Live Production</span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {flagshipProject.architecture.map((stage) => (
                      <div
                        key={stage.step}
                        className="group/stage rounded-lg border border-slate-800/80 bg-[#0F172A]/75 px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/30 hover:bg-[#0F172A]"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-heading text-xs font-bold text-sky-400 transition-transform duration-200 group-hover/stage:scale-110">
                            {stage.step}
                          </span>
                          <h4 className="font-heading text-sm font-semibold text-slate-100">
                            {stage.title}
                          </h4>
                        </div>
                        <p className="mt-1 pl-6 text-xs leading-relaxed text-slate-400">
                          {stage.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                  <span>Multi-tenant ready</span>
                  <span className="font-medium text-slate-300">Laravel 13 + Filament</span>
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {secondaryProjects.map((project, index) => (
            <SpotlightCard
              key={project.id}
              as="article"
              revealDelay={index * 110}
              className="flex flex-col rounded-2xl border border-slate-800/80 bg-[#0F172A]/75"
              contentClassName="relative z-10 flex flex-1 flex-col"
            >
              <ProjectPreview
                src={project.image}
                title={project.title}
                subtitle={project.subtitle}
                displayUrl={project.displayUrl}
                stack={project.stack}
              />

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-sky-400">{project.subtitle}</p>
                      <h3 className="mt-1.5 font-heading text-xl font-bold text-slate-50">
                        {project.title}
                      </h3>
                    </div>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-[#030712] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/60 hover:text-sky-300"
                        aria-label={`Visit ${project.title}`}
                      >
                        <span>{project.displayUrl}</span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#030712] px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
