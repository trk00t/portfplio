import { useEffect, useRef } from 'react'

const SPACING = 30
const RADIUS = 150
const STRENGTH = 26
const EASE = 0.12

export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas ? canvas.getContext('2d') : null
    if (!canvas || !ctx) {
      return undefined
    }

    const interactive = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches

    let width = 0
    let height = 0
    let base = new Float32Array(0)
    let offset = new Float32Array(0)
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, active: false }

    const build = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cols = Math.ceil(width / SPACING) + 1
      const rows = Math.ceil(height / SPACING) + 1
      const startX = (width - (cols - 1) * SPACING) / 2
      const startY = (height - (rows - 1) * SPACING) / 2
      base = new Float32Array(cols * rows * 2)
      offset = new Float32Array(cols * rows * 2)
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = (r * cols + c) * 2
          base[i] = startX + c * SPACING
          base[i + 1] = startY + r * SPACING
        }
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      let moving = false
      const radiusSq = RADIUS * RADIUS
      ctx.beginPath()
      for (let i = 0; i < base.length; i += 2) {
        const bx = base[i]
        const by = base[i + 1]
        let tx = 0
        let ty = 0
        let glow = 0
        if (mouse.active) {
          const dx = bx - mouse.x
          const dy = by - mouse.y
          const distSq = dx * dx + dy * dy
          if (distSq < radiusSq) {
            const dist = Math.sqrt(distSq) || 1
            const falloff = 1 - dist / RADIUS
            const force = falloff * falloff * STRENGTH
            tx = (dx / dist) * force
            ty = (dy / dist) * force
            glow = falloff
          }
        }
        const ox = offset[i] + (tx - offset[i]) * EASE
        const oy = offset[i + 1] + (ty - offset[i + 1]) * EASE
        offset[i] = ox
        offset[i + 1] = oy
        if (Math.abs(tx - ox) > 0.05 || Math.abs(ty - oy) > 0.05) {
          moving = true
        }
        const x = bx + ox
        const y = by + oy
        if (glow > 0.45) {
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(x, y)
        }
        if (glow > 0) {
          const size = 1.2 + glow * 1.8
          ctx.fillStyle = `rgba(56, 189, 248, ${(0.2 + glow * 0.7).toFixed(3)})`
          ctx.fillRect(x - size / 2, y - size / 2, size, size)
        } else {
          ctx.fillStyle = 'rgba(148, 163, 184, 0.18)'
          ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2)
        }
      }
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)'
      ctx.lineWidth = 1
      ctx.stroke()
      return moving
    }

    const tick = () => {
      raf = 0
      const moving = draw()
      if (visible && (mouse.active || moving)) {
        raf = requestAnimationFrame(tick)
      }
    }

    const start = () => {
      if (!raf && visible) {
        raf = requestAnimationFrame(tick)
      }
    }

    const handleMove = (e) => {
      if (e.pointerType !== 'mouse') {
        return
      }
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active =
        mouse.x >= -RADIUS && mouse.x <= rect.width + RADIUS && mouse.y >= -RADIUS && mouse.y <= rect.height + RADIUS
      start()
    }

    const handleLeave = () => {
      mouse.active = false
      start()
    }

    build()
    draw()

    const resizeObserver = new ResizeObserver(() => {
      build()
      draw()
    })
    resizeObserver.observe(canvas)

    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true
      if (visible) {
        start()
      }
    })
    visibilityObserver.observe(canvas)

    if (interactive) {
      window.addEventListener('pointermove', handleMove, { passive: true })
      document.documentElement.addEventListener('mouseleave', handleLeave)
    }

    return () => {
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener('pointermove', handleMove)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      if (raf) {
        cancelAnimationFrame(raf)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="hero-canvas pointer-events-none absolute inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    />
  )
}
