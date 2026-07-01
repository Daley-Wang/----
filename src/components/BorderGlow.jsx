import { useCallback, useEffect, useRef } from 'react'
import './BorderGlow.css'

const GRADIENT_POSITIONS = ['80% 55%', '69% 34%', '8% 6%', '41% 38%', '86% 85%', '82% 18%', '51% 4%']
const GRADIENT_KEYS = ['--gradient-one', '--gradient-two', '--gradient-three', '--gradient-four', '--gradient-five', '--gradient-six', '--gradient-seven']
const COLOR_MAP = [0, 1, 2, 0, 1, 2, 1]

function parseHSL(value) {
  const match = value.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/)
  if (!match) return { h: 40, s: 80, l: 80 }
  return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) }
}

function buildGlowVars(glowColor, intensity) {
  const { h, s, l } = parseHSL(glowColor)
  const opacity = [100, 60, 50, 40, 30, 20, 10]
  const suffix = ['', '-60', '-50', '-40', '-30', '-20', '-10']

  return opacity.reduce((variables, value, index) => ({
    ...variables,
    [`--glow-color${suffix[index]}`]: `hsl(${h}deg ${s}% ${l}% / ${Math.min(value * intensity, 100)}%)`,
  }), {})
}

function buildGradientVars(colors) {
  const variables = {}
  GRADIENT_KEYS.forEach((key, index) => {
    const color = colors[Math.min(COLOR_MAP[index], colors.length - 1)]
    variables[key] = `radial-gradient(at ${GRADIENT_POSITIONS[index]}, ${color} 0, transparent 50%)`
  })
  variables['--gradient-base'] = `linear-gradient(${colors[0]} 0 100%)`
  return variables
}

export default function BorderGlow({
  children,
  className = '',
  testId,
  edgeSensitivity = 42,
  glowColor = '39 56 68',
  backgroundColor = 'transparent',
  borderRadius = 0,
  glowRadius = 34,
  glowIntensity = 0.72,
  coneSpread = 22,
  animated = false,
  colors = ['#d9b77d', '#edf3ef', '#789bad'],
  fillOpacity = 0.22,
  showFill = true,
}) {
  const cardRef = useRef(null)

  const handlePointerMove = useCallback((event) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const dx = x - centerX
    const dy = y - centerY
    const horizontalRatio = centerX ? Math.abs(dx) / centerX : 0
    const verticalRatio = centerY ? Math.abs(dy) / centerY : 0
    const edgeProximity = Math.min(Math.max(horizontalRatio, verticalRatio), 1) * 100
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90
    if (angle < 0) angle += 360

    card.style.setProperty('--edge-proximity', edgeProximity.toFixed(3))
    card.style.setProperty('--cursor-angle', `${angle.toFixed(3)}deg`)
  }, [])

  useEffect(() => {
    const card = cardRef.current
    if (!animated || !card) return undefined

    card.classList.add('sweep-active')
    const timeout = window.setTimeout(() => card.classList.remove('sweep-active'), 1800)
    return () => window.clearTimeout(timeout)
  }, [animated])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`border-glow-card${showFill ? '' : ' border-glow-edge-only'} ${className}`}
      data-testid={testId}
      style={{
        '--card-bg': backgroundColor,
        '--edge-sensitivity': edgeSensitivity,
        '--border-radius': `${borderRadius}px`,
        '--glow-padding': `${glowRadius}px`,
        '--cone-spread': coneSpread,
        '--fill-opacity': fillOpacity,
        ...buildGlowVars(glowColor, glowIntensity),
        ...buildGradientVars(colors),
      }}
    >
      {showFill
        ? <span className="edge-light" aria-hidden="true" />
        : <span className="edge-trace" aria-hidden="true" />}
      <div className="border-glow-inner">{children}</div>
    </div>
  )
}
