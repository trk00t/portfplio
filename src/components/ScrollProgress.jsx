import { motion as Motion, useScroll, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 })

  return (
    <Motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-sky-500 via-sky-300 to-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.85)]"
      aria-hidden="true"
    />
  )
}
