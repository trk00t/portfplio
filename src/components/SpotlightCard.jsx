import { useEffect, useRef } from 'react'
import Reveal from './Reveal'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

const clamp = (value) => Math.min(1, Math.max(0, value))

export default function SpotlightCard({
  as = 'div',
  featured = false,
  maxTilt,
  className = '',
  contentClassName = 'relative z-10',
  wrapperClassName = '',
  revealDelay = 0,
  revealVariant = 'rise',
  id,
  children,
}) {
  const Tag = as
  const cardRef = useRef(null)
  const rafRef = useRef(0)
  const enabledRef = useRef(false)
  const pointerRef = useRef({ px: 0.5, py: 0.5, w: 0, h: 0 })
  const tilt = maxTilt ?? (featured ? 3.5 : 7)

  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER_QUERY)
    const update = () => {
      enabledRef.current = query.matches
    }
    update()
    query.addEventListener('change', update)
    return () => {
      query.removeEventListener('change', update)
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const applyFrame = () => {
    rafRef.current = 0
    const el = cardRef.current
    if (!el) {
      return
    }
    const { px, py, w, h } = pointerRef.current
    el.style.setProperty('--mouse-x', `${(px * w).toFixed(1)}px`)
    el.style.setProperty('--mouse-y', `${(py * h).toFixed(1)}px`)
    el.style.setProperty('--rx', `${((0.5 - py) * 2 * tilt).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((px - 0.5) * 2 * tilt).toFixed(2)}deg`)
    el.style.setProperty('--px', (px - 0.5).toFixed(3))
    el.style.setProperty('--py', (py - 0.5).toFixed(3))
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse' && enabledRef.current && cardRef.current) {
      cardRef.current.classList.add('is-tilting')
    }
  }

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !enabledRef.current || !cardRef.current) {
      return
    }
    const host = cardRef.current.parentElement || cardRef.current
    const rect = host.getBoundingClientRect()
    pointerRef.current = {
      px: clamp((e.clientX - rect.left) / rect.width),
      py: clamp((e.clientY - rect.top) / rect.height),
      w: rect.width,
      h: rect.height,
    }
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(applyFrame)
    }
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (!el) {
      return
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    el.classList.remove('is-tilting')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--px', '0')
    el.style.setProperty('--py', '0')
  }

  const hoverClasses = featured
    ? 'hover:border-sky-400/45 hover:shadow-[0_40px_100px_-40px_rgba(56,189,248,0.5)]'
    : 'hover:border-slate-700 hover:shadow-[0_30px_70px_-40px_rgba(56,189,248,0.35)]'

  return (
    <Reveal id={id} delay={revealDelay} variant={revealVariant} className={`h-full ${wrapperClassName}`}>
      <Tag
        ref={cardRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`tilt-card group/card relative h-full overflow-hidden ${hoverClasses} ${className}`}
      >
        <div
          className="tilt-glare pointer-events-none absolute inset-0 z-[15] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          aria-hidden="true"
        />
        <div
          className="spotlight-border pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          aria-hidden="true"
        />
        <div className={contentClassName}>{children}</div>
      </Tag>
    </Reveal>
  )
}
