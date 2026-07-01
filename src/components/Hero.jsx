import { useRef, useState } from 'react'
import { profile } from '../content/portfolio'

const HERO_FACE_STOP_TIME = 7.6

export default function Hero({ onIntroComplete }) {
  const videoRef = useRef(null)
  const introNotifiedRef = useRef(false)
  const [introComplete, setIntroComplete] = useState(false)

  const startIntroVideo = () => {
    if (!videoRef.current) return

    videoRef.current.currentTime = 0
    introNotifiedRef.current = false
    setIntroComplete(false)
    videoRef.current.play()?.catch(() => {})
  }

  const completeIntro = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setIntroComplete(true)
    if (!introNotifiedRef.current) {
      introNotifiedRef.current = true
      onIntroComplete?.()
    }
  }

  const holdFaceFrame = () => {
    if (videoRef.current?.currentTime >= HERO_FACE_STOP_TIME) {
      completeIntro()
    }
  }

  return (
    <section
      className={`hero ${introComplete ? 'hero-intro-complete' : 'hero-intro-playing'}`}
      data-intro-complete={introComplete ? 'true' : 'false'}
      data-motion-hero
      id="top"
    >
      <video
        ref={videoRef}
        className="hero-video"
        src="/videos/hero-intro-raw.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        data-intro-complete={introComplete ? 'true' : 'false'}
        aria-hidden="true"
        tabIndex="-1"
        onLoadedMetadata={startIntroVideo}
        onTimeUpdate={holdFaceFrame}
        onEnded={completeIntro}
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-message hero-copy-cluster hero-copy-panel hero-copy-right hero-copy-balanced">
          <div
            className="hero-copy-primary hero-copy-center"
            data-motion-hero-panel
          >
            <div className="hero-name" data-motion-name>
              <strong>WANG XIAOCONG——Daley Wang</strong>
              <span>PORTFOLIO · 2026</span>
            </div>
            <div className="hero-copy-divider" aria-hidden="true" />
            <div className="hero-status">
              <span className="status-dot" />
              TECHNICAL THINKER · PROJECT BUILDER
            </div>
            <h1 data-motion-hero-title aria-label="把复杂技术，变成清晰价值">
              <span>把复杂技术，</span><span>变成清晰价值</span>
            </h1>
          </div>
          <div className="hero-recruiting hero-copy-meta hero-copy-side" data-motion-hero-meta>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
            <strong>{profile.role}</strong>
            <p>{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
