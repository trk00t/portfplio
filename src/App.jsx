import { MotionConfig } from 'framer-motion'
import CursorGlow from './components/CursorGlow'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollProgress from './components/ScrollProgress'
import Services from './components/Services'
import Skills from './components/Skills'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#030712] text-slate-50">
        <ScrollProgress />
        <CursorGlow />
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Skills />
          <Services />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
