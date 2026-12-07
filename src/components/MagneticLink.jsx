import { useEffect, useRef } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function MagneticLink({ strength = 0.3, className = '', children, ...rest }) {
  const ref = useRef(null)
  const rafRef = useRef(0)
  const enabledRef = useRef(false)
  const offsetRef = useRef({ x: 0, y: 0 })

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
    const el = ref.current
    if (!el) {
      return
    }
    el.style.setProperty('--mx', `${offsetRef.current.x.toFixed(2)}px`)
    el.style.setProperty('--my', `${offsetRef.current.y.toFixed(2)}px`)
  }

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse' && enabledRef.current && ref.current) {
      ref.current.classList.add('is-magnetic-active')
    }
  }

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !enabledRef.current || !ref.current) {
      return
    }
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2 - offsetRef.current.x
    const cy = rect.top + rect.height / 2 - offsetRef.current.y
    offsetRef.current = {
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    }
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(applyFrame)
    }
  }

  const handlePointerLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
    offsetRef.current = { x: 0, y: 0 }
    if (ref.current) {
      ref.current.classList.remove('is-magnetic-active')
      applyFrame()
    }
  }

  return (
    <a
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`magnetic ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
