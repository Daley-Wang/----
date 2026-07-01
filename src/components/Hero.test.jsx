import { fireEvent, render } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Hero from './Hero'

describe('Hero motion handoff', () => {
  it('notifies the motion system once when the intro reaches the face frame', () => {
    const onIntroComplete = vi.fn()
    const { container } = render(<Hero onIntroComplete={onIntroComplete} />)
    const video = container.querySelector('video')
    video.pause = vi.fn()
    video.currentTime = 7.7

    fireEvent.timeUpdate(video)
    fireEvent.timeUpdate(video)

    expect(onIntroComplete).toHaveBeenCalledTimes(1)
  })
})
