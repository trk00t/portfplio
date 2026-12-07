import { useEffect, useRef, useState } from 'react'
import { contactMethods, profile, services } from '../data/portfolioData'
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  StoreIcon,
  WhatsappIcon,
} from './Icons'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

const serviceIconMap = {
  store: StoreIcon,
  layers: LayersIcon,
}

const contactIconMap = {
  mail: MailIcon,
  whatsapp: WhatsappIcon,
  github: GithubIcon,
}

const contactIconStyleMap = {
  email: 'group-hover/contact:border-sky-400/50 group-hover/contact:text-sky-300 group-hover/contact:shadow-[0_0_20px_-4px_rgba(56,189,248,0.55)]',
  whatsapp: 'group-hover/contact:border-emerald-400/50 group-hover/contact:text-emerald-300 group-hover/contact:shadow-[0_0_20px_-4px_rgba(52,211,153,0.55)]',
  github: 'group-hover/contact:border-slate-500/60 group-hover/contact:text-slate-100 group-hover/contact:shadow-[0_0_20px_-4px_rgba(148,163,184,0.45)]',
}

export default function Services() {
  const [copiedId, setCopiedId] = useState(null)
  const copyTimerRef = useRef(0)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  const handleCopy = async (id, value) => {
    try {
      await navigator.clipboard?.writeText(value)
      setCopiedId(id)
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null)
      }, 2000)
    } catch {
      setCopiedId(null)
    }
  }

  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Services
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Work With Me
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Turnkey digital commerce platforms and custom full-stack web applications engineered for speed, clarity, and reliable operations.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {services.map((service, index) => {
            const IconComponent = serviceIconMap[service.icon] || LayersIcon
            return (
              <SpotlightCard
                key={service.id}
                revealDelay={index * 110}
                className="flex flex-col rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-6 sm:p-8"
                contentClassName="relative z-10 flex flex-1 flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <div className="icon-spring flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-[#030712] text-sky-400 group-hover/card:-rotate-6 group-hover/card:scale-110 group-hover/card:border-sky-400/50 group-hover/card:shadow-[0_0_24px_-4px_rgba(56,189,248,0.5)]">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-50">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="group/deliv flex items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-slate-100">
                        <span className="icon-spring mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-sky-400/25 bg-sky-400/10 text-sky-400 group-hover/deliv:scale-110 group-hover/deliv:border-sky-400/60 group-hover/deliv:bg-sky-400/20">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-slate-800/80 pt-5">
                  <a
                    href="#contact"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 transition-colors hover:text-sky-300"
                  >
                    <span>Discuss a project</span>
                    <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </SpotlightCard>
            )
          })}
        </div>

        <SpotlightCard
          id="contact"
          maxTilt={3}
          revealDelay={120}
          wrapperClassName="mt-10 scroll-mt-24"
          className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-6 sm:p-8 lg:p-10"
          contentClassName="relative z-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="group/loc inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                <MapPinIcon className="icon-spring h-3.5 w-3.5 group-hover/loc:-translate-y-0.5 group-hover/loc:scale-110" />
                <span>{profile.location} · Remote Worldwide</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold text-slate-50 sm:text-3xl">
                Ready to build or launch your store?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                Reach out directly via email, WhatsApp, or GitHub to discuss your requirements, timeline, and technical scope.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {contactMethods.map((method) => {
              const IconComponent = contactIconMap[method.icon] || MailIcon
              const isExternal = method.href.startsWith('http')
              const canCopy = method.id === 'email' || method.id === 'whatsapp'
              const isCopied = copiedId === method.id
              const haloClasses = contactIconStyleMap[method.id] || contactIconStyleMap.email

              return (
                <div
                  key={method.id}
                  className="group/contact flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#030712] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/50"
                >
                  <a
                    href={method.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div
                      className={`icon-spring flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] text-sky-400 group-hover/contact:-rotate-6 group-hover/contact:scale-110 ${haloClasses}`}
                    >
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        {method.label}
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-100">
                        {method.value}
                      </p>
                    </div>
                  </a>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {canCopy && (
                      <button
                        type="button"
                        onClick={() => handleCopy(method.id, method.value)}
                        aria-label={isCopied ? `${method.label} copied` : `Copy ${method.label}`}
                        className={`icon-spring flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                          isCopied
                            ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-400 scale-105'
                            : 'border-slate-800 bg-[#0F172A] text-slate-400 hover:border-slate-700 hover:text-sky-300 active:scale-95'
                        }`}
                      >
                        {isCopied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
                      </button>
                    )}
                    <a
                      href={method.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      aria-label={method.actionLabel}
                      className="flex h-8 w-8 items-center justify-center text-slate-500 transition-colors group-hover/contact:text-sky-400"
                    >
                      <ArrowUpRightIcon className="icon-spring h-4 w-4 group-hover/contact:-translate-y-0.5 group-hover/contact:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}
