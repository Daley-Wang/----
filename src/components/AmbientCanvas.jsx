import { useEffect, useRef } from 'react'

export default function AmbientCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canAnimate = typeof window.matchMedia === 'function'
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canAnimate) return

    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    let frame
    let particles = []

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.clientWidth * ratio
      canvas.height = canvas.clientHeight * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      particles = Array.from({ length: 42 }, (_, index) => ({
        x: Math.random() * canvas.clientWidth,
        y: Math.random() * canvas.clientHeight,
        radius: index % 7 === 0 ? 2 : 1,
        speed: 0.08 + Math.random() * 0.18,
        offset: Math.random() * Math.PI * 2,
      }))
    }

    const draw = (time = 0) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      context.clearRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        particle.y -= particle.speed
        particle.x += Math.sin(time * 0.00025 + particle.offset) * 0.12
        if (particle.y < -10) particle.y = height + 10

        context.beginPath()
        context.fillStyle = index % 7 === 0 ? 'rgba(174, 255, 157, .62)' : 'rgba(204, 223, 207, .22)'
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      })

      frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas className="ambient-canvas" ref={canvasRef} aria-hidden="true" />
}
