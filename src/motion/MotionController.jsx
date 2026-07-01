import usePortfolioMotion from './usePortfolioMotion'

export default function MotionController({ rootRef, heroReady }) {
  usePortfolioMotion(rootRef, heroReady)
  return null
}
