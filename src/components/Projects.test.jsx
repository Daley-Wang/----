import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Projects from './Projects'

describe('Projects BorderGlow integration', () => {
  it('renders one border glow visual for every project card', () => {
    render(<Projects />)

    expect(screen.getAllByTestId('project-border-glow')).toHaveLength(4)
    expect(screen.getAllByTestId('project-card')).toHaveLength(4)
  })

  it('keeps every project metric inside its glow visual', () => {
    render(<Projects />)

    const glowVisuals = screen.getAllByTestId('project-border-glow')
    expect(glowVisuals[0]).toHaveTextContent('120%')
    expect(glowVisuals[1]).toHaveTextContent('98%+')
    expect(glowVisuals[2]).toHaveTextContent('3 个项目')
    expect(glowVisuals[3]).toHaveTextContent('300%+')
  })

  it('uses edge-only glow without a center fill', () => {
    render(<Projects />)

    screen.getAllByTestId('project-border-glow').forEach((visual) => {
      expect(visual).toHaveClass('border-glow-edge-only')
    })
  })
})
