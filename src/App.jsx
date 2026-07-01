import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Hobbies from './components/Hobbies'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import Strengths from './components/Strengths'

const MotionController = lazy(() => import('./motion/MotionController'))

export default function App() {
  const motionRootRef = useRef(null)
  const [heroReady, setHeroReady] = useState(false)
  const [motionEnabled, setMotionEnabled] = useState(false)

  useEffect(() => {
    const enableMotion = () => setMotionEnabled(true)

    if (typeof window.requestIdleCallback === 'function') {
      const handle = window.requestIdleCallback(enableMotion, { timeout: 1200 })
      return () => window.cancelIdleCallback?.(handle)
    }

    const handle = window.setTimeout(enableMotion, 350)
    return () => window.clearTimeout(handle)
  }, [])

  return (
    <>
      <Navigation />
      <main ref={motionRootRef} data-motion-root>
        <Hero onIntroComplete={() => setHeroReady(true)} />
        <About />
        <Projects />
        <Strengths />
        <Hobbies />
        <Contact />
      </main>
      {motionEnabled && (
        <Suspense fallback={null}>
          <MotionController rootRef={motionRootRef} heroReady={heroReady} />
        </Suspense>
      )}
    </>
  )
}
