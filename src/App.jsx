import { Suspense, lazy, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

const BackgroundScene = lazy(() => import('./components/three/BackgroundScene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch {
    return false
  }
}

export default function App() {
  const [webgl, setWebgl] = useState(false)
  useEffect(() => setWebgl(hasWebGL()), [])

  return (
    <div className="noise relative">
      {/* static gradient fallback sits under the 3D layer */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_70%_20%,rgb(124_58_237/0.18),transparent_55%),radial-gradient(ellipse_at_10%_80%,rgb(59_130_246/0.12),transparent_50%)]" aria-hidden />
      {webgl && (
        <Suspense fallback={null}>
          <BackgroundScene />
        </Suspense>
      )}
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-violet focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
