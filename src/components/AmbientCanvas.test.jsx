import { render } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AmbientCanvas from './AmbientCanvas'

describe('AmbientCanvas', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockReturnValue({
        matches: true,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    )
  })

  it('does not request animation frames when reduced motion is enabled', () => {
    const requestAnimationFrame = vi.fn()
    vi.stubGlobal('requestAnimationFrame', requestAnimationFrame)

    render(<AmbientCanvas />)

    expect(requestAnimationFrame).not.toHaveBeenCalled()
  })
})
