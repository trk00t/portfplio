import { useState } from 'react'
import { skillColors, skillGroups, skillUsage } from '../data/portfolioData'
import { CloseIcon, CodeIcon, CreditCardIcon, DatabaseIcon } from './Icons'
import Reveal from './Reveal'
import { SkillIcon } from './SkillIcons'
import SpotlightCard from './SpotlightCard'

const groupIconMap = {
  database: DatabaseIcon,
  code: CodeIcon,
  payments: CreditCardIcon,
}

const allSkills = skillGroups.flatMap((group) => group.skills)
const marqueeRowOne = allSkills.slice(0, 11)
const marqueeRowTwo = allSkills.slice(11)

const skillCategoryMap = skillGroups.reduce((acc, group) => {
  group.skills.forEach((skill) => {
    acc[skill] = group.title
  })
  return acc
}, {})

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null)

  const toggleSkill = (skill) => {
    setActiveSkill((prev) => (prev === skill ? null : skill))
  }

  const activeColor = activeSkill ? skillColors[activeSkill] || '#38BDF8' : '#38BDF8'

  return (
    <section id="skills" className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Technical Stack
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              Core Engineering Skills
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Hover or tap any technology icon to inspect how it powers production backends, payment rails, and frontend systems.
          </p>
        </Reveal>

        <Reveal delay={80} className="mt-10 space-y-3">
          <div className="marquee py-1">
            <div className="marquee-track gap-3" style={{ '--marquee-duration': '36s' }}>
              {[...marqueeRowOne, ...marqueeRowOne].map((skill, index) => {
                const halo = skillColors[skill] || '#38BDF8'
                const isActive = activeSkill === skill
                return (
                  <button
                    key={`r1-${skill}-${index}`}
                    type="button"
                    data-skill={skill}
                    data-active={isActive}
                    onClick={() => toggleSkill(skill)}
                    style={{ '--halo': halo }}
                    className="skill-chip relative inline-flex shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]/85 px-4 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <span className="skill-halo" aria-hidden="true" />
                    <SkillIcon name={skill} className="skill-icon relative z-10 h-4 w-4 shrink-0" />
                    <span className="relative z-10">{skill}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="marquee py-1">
            <div className="marquee-track gap-3" data-direction="right" style={{ '--marquee-duration': '40s' }}>
              {[...marqueeRowTwo, ...marqueeRowTwo].map((skill, index) => {
                const halo = skillColors[skill] || '#38BDF8'
                const isActive = activeSkill === skill
                return (
                  <button
                    key={`r2-${skill}-${index}`}
                    type="button"
                    data-skill={skill}
                    data-active={isActive}
                    onClick={() => toggleSkill(skill)}
                    style={{ '--halo': halo }}
                    className="skill-chip relative inline-flex shrink-0 cursor-pointer items-center gap-2.5 overflow-hidden rounded-xl border border-slate-800 bg-[#0F172A]/85 px-4 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <span className="skill-halo" aria-hidden="true" />
                    <SkillIcon name={skill} className="skill-icon relative z-10 h-4 w-4 shrink-0" />
                    <span className="relative z-10">{skill}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {activeSkill && (
          <div
            style={{ '--halo': activeColor }}
            className="mt-6 flex flex-col gap-3 rounded-2xl border border-slate-800 bg-[#0F172A]/95 p-4 shadow-[0_18px_48px_-24px_var(--halo)] transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div className="flex items-center gap-3.5">
              <div
                style={{ borderColor: `color-mix(in srgb, ${activeColor} 45%, transparent)`, color: activeColor }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-[#030712]"
              >
                <SkillIcon name={activeSkill} className="h-5 w-5" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-sm font-bold text-slate-50">{activeSkill}</span>
                  <span className="rounded-md border border-slate-800 bg-[#030712] px-2 py-0.5 text-[11px] font-medium text-sky-400">
                    {skillCategoryMap[activeSkill]}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
                  {skillUsage[activeSkill]}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center self-end rounded-lg border border-slate-800 bg-[#030712] text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-100 sm:self-center"
              aria-label="Clear selected skill"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        )}

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const IconComponent = groupIconMap[group.icon] || CodeIcon
            return (
              <SpotlightCard
                key={group.id}
                revealVariant="pop"
                revealDelay={index * 110}
                className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-6"
                contentClassName="relative z-10"
              >
                <div className="flex items-center gap-3">
                  <div className="icon-spring flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#030712] text-sky-400 group-hover/card:-rotate-6 group-hover/card:scale-110 group-hover/card:border-sky-400/50 group-hover/card:shadow-[0_0_22px_-4px_rgba(56,189,248,0.5)]">
                    <IconComponent className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-slate-50">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => {
                    const halo = skillColors[skill] || '#38BDF8'
                    const isActive = activeSkill === skill
                    return (
                      <button
                        key={skill}
                        type="button"
                        data-skill={skill}
                        data-active={isActive}
                        onClick={() => toggleSkill(skill)}
                        aria-pressed={isActive}
                        style={{ '--halo': halo }}
                        className="skill-chip relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-slate-800 bg-[#030712] px-3 py-1.5 text-xs font-medium text-slate-200"
                      >
                        <span className="skill-halo" aria-hidden="true" />
                        <SkillIcon name={skill} className="skill-icon relative z-10 h-4 w-4 shrink-0" />
                        <span className="relative z-10">{skill}</span>
                      </button>
                    )
                  })}
                </div>
              </SpotlightCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
