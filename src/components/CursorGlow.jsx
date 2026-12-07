import { useEffect, useRef } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia(FINE_POINTER_QUERY).matches) {
      return undefined
    }
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const current = { x: target.x, y: target.y }
    let raf = 0

    const tick = () => {
      current.x += (target.x - current.x) * 0.14
      current.y += (target.y - current.y) * 0.14
      el.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0) translate(-50%, -50%)`
      if (Math.abs(target.x - current.x) > 0.3 || Math.abs(target.y - current.y) > 0.3) {
        raf = requestAnimationFrame(tick)
      } else {
        raf = 0
      }
    }

    const handleMove = (e) => {
      if (e.pointerType !== 'mouse') {
        return
      }
      target.x = e.clientX
      target.y = e.clientY
      el.style.opacity = '1'
      if (!raf) {
        raf = requestAnimationFrame(tick)
      }
    }

    const handleLeave = () => {
      el.style.opacity = '0'
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      if (raf) {
        cancelAnimationFrame(raf)
      }
    }
  }, [])

  return (
    <div
      ref={ref}
      className="cursor-glow pointer-events-none fixed left-0 top-0 z-30 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-500"
      aria-hidden="true"
    />
  )
}
