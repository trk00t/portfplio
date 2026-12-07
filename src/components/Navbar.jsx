import { useState, useEffect } from 'react'
import { navItems, profile } from '../data/portfolioData'
import { CloseIcon, DownloadIcon, GithubIcon, MenuIcon } from './Icons'
import MagneticLink from './MagneticLink'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-slate-800/80 bg-[#030712]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group/brand inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-50 transition-colors hover:text-sky-400"
        >
          <span className="icon-spring flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] font-heading text-xs font-bold tracking-tight text-slate-50 group-hover/brand:-rotate-6 group-hover/brand:scale-105 group-hover/brand:border-sky-400/50 group-hover/brand:text-sky-300 group-hover/brand:shadow-[0_0_18px_-4px_rgba(56,189,248,0.55)]">
            TG
          </span>
          <span className="font-heading text-base font-semibold">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-slate-50"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <MagneticLink
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.32}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0F172A] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-slate-50"
            aria-label="Tarek Gousmi on GitHub"
          >
            <GithubIcon className="icon-spring h-3.5 w-3.5 group-hover:scale-110 group-hover:-rotate-12 group-hover:text-sky-400" />
            <span>GitHub</span>
          </MagneticLink>
          <MagneticLink
            href={profile.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.32}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:border-sky-400/60 hover:bg-sky-400/20 hover:text-sky-100"
          >
            <DownloadIcon className="icon-spring h-3.5 w-3.5 group-hover:translate-y-0.5 group-hover:scale-110" />
            <span>Download CV</span>
          </MagneticLink>
          <MagneticLink
            href="#contact"
            strength={0.32}
            className="inline-flex items-center rounded-lg bg-sky-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_6px_18px_-8px_rgba(56,189,248,0.65)] hover:bg-sky-300"
          >
            Work With Me
          </MagneticLink>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="group/menu inline-flex items-center justify-center rounded-lg border border-slate-800 bg-[#0F172A] p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-slate-50 md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <span className={`icon-spring inline-flex ${menuOpen ? 'rotate-90 scale-105 text-sky-400' : 'group-hover/menu:scale-110'}`}>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </span>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800/80 bg-[#030712]/95 px-4 pb-6 pt-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-[#0F172A] hover:text-slate-50"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800/80 pt-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-[#0F172A] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-700"
            >
              <GithubIcon className="icon-spring h-4 w-4 group-hover:scale-110 group-hover:text-sky-400" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-sky-400/35 bg-sky-400/10 px-4 py-2.5 text-sm font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-sky-400/20"
            >
              <DownloadIcon className="icon-spring h-4 w-4 group-hover:translate-y-0.5" />
              <span>Download CV</span>
            </a>
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex items-center justify-center rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
            >
              Work With Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
