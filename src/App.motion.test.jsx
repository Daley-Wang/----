import { render, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

const { usePortfolioMotionMock } = vi.hoisted(() => ({
  usePortfolioMotionMock: vi.fn(),
}))

vi.mock('./motion/usePortfolioMotion', () => ({
  default: usePortfolioMotionMock,
}))

describe('App motion orchestration', () => {
  beforeEach(() => {
    usePortfolioMotionMock.mockClear()
  })

  it('connects the page root and hero opening state to the deferred motion hook', async () => {
    vi.stubGlobal('requestIdleCallback', (callback) => {
      callback()
      return 1
    })

    render(<App />)

    await waitFor(() => expect(usePortfolioMotionMock).toHaveBeenCalledOnce())
    expect(usePortfolioMotionMock.mock.calls[0][0]).toHaveProperty('current')
    expect(usePortfolioMotionMock.mock.calls[0][1]).toBe(false)
    vi.unstubAllGlobals()
  })
})
