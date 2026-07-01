import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import BorderGlow from './BorderGlow'

describe('BorderGlow edge-only mode', () => {
  it('renders a border track without the center-masked light layer', () => {
    const { container } = render(
      <BorderGlow showFill={false}>
        <div>content</div>
      </BorderGlow>,
    )

    expect(container.querySelector('.edge-trace')).toBeInTheDocument()
    expect(container.querySelector('.edge-light')).not.toBeInTheDocument()
  })
})
