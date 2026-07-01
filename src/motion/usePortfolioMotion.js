import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SELECTORS = {
  sections: '[data-motion-section]',
  title: '[data-motion-title]',
  items: '[data-motion-item]',
  images: '[data-motion-image]',
}

export default function usePortfolioMotion(rootRef, heroReady) {
  useGSAP(
    () => {
      const root = rootRef.current

      if (!root || typeof window.matchMedia !== 'function') return undefined

      root.classList.add('gsap-motion')

      const media = gsap.matchMedia()

      media.add(
        {
          desktop: '(min-width: 769px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        ({ conditions }) => {
          const { desktop, reduceMotion } = conditions
          const sections = gsap.utils.toArray(SELECTORS.sections, root)

          if (reduceMotion) {
            gsap.set(
              root.querySelectorAll(
                `${SELECTORS.title}, ${SELECTORS.items}, ${SELECTORS.images}`,
              ),
              { clearProps: 'all' },
            )
            return
          }

          sections.forEach((section) => {
            const title = section.querySelector(SELECTORS.title)
            const items = gsap.utils.toArray(SELECTORS.items, section)
            const imageFrames = gsap.utils.toArray(SELECTORS.images, section)
            const entrance = gsap.timeline({
              paused: true,
              defaults: { overwrite: 'auto' },
            })

            if (title) {
              entrance.fromTo(
                title,
                {
                  '--motion-y': `${desktop ? 82 : 54}px`,
                  '--motion-scale': desktop ? 1.08 : 1.04,
                  autoAlpha: 0,
                  transformOrigin: '50% 100%',
                },
                {
                  '--motion-y': '0px',
                  '--motion-scale': 1,
                  autoAlpha: 1,
                  duration: desktop ? 1.22 : 1,
                  ease: 'expo.out',
                },
              )
            }

            if (imageFrames.length) {
              entrance.fromTo(
                imageFrames,
                {
                  '--motion-y': `${desktop ? 48 : 30}px`,
                  clipPath: 'inset(0 0 100% 0)',
                },
                {
                  '--motion-y': '0px',
                  clipPath: 'inset(0 0 0% 0)',
                  duration: 1.4,
                  stagger: 0.14,
                  ease: 'power4.out',
                },
                title ? 0.22 : 0,
              )
            }

            if (items.length) {
              entrance.fromTo(
                items,
                {
                  '--motion-y': `${desktop ? 92 : 62}px`,
                  '--motion-scale': desktop ? 0.88 : 0.92,
                  autoAlpha: 0,
                  transformOrigin: '50% 100%',
                },
                {
                  '--motion-y': '0px',
                  '--motion-scale': 1,
                  autoAlpha: 1,
                  duration: desktop ? 1.12 : 0.96,
                  stagger: desktop ? 0.14 : 0.1,
                  ease: 'power4.out',
                },
                title ? 0.38 : 0.15,
              )
            }

            ScrollTrigger.create({
              trigger: section,
              start: 'top 76%',
              onEnter(self) {
                entrance.play()
                self.kill(false)
              },
            })

          })
        },
      )

      ScrollTrigger.refresh()

      return () => {
        media.revert()
        root.classList.remove('gsap-motion')
      }
    },
    { scope: rootRef },
  )

  useGSAP(
    () => {
      const root = rootRef.current

      if (
        !heroReady ||
        !root ||
        typeof window.matchMedia !== 'function' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return undefined
      }

      const hero = root.querySelector('[data-motion-hero]')
      if (!hero) return undefined

      const panel = hero.querySelector('[data-motion-hero-panel]')
      const meta = hero.querySelector('[data-motion-hero-meta]')
      const video = hero.querySelector('.hero-video')
      const opening = gsap.timeline({ defaults: { overwrite: 'auto' } })

      if (video) {
        opening.to(
          video,
          {
            filter: 'saturate(.58) contrast(1.1) brightness(.4)',
            scale: 1.02,
            duration: 2.2,
            ease: 'power2.out',
          },
          0,
        )
      }

      if (panel) {
        opening.fromTo(
          panel,
          {
            y: 64,
            scale: 0.96,
            autoAlpha: 0,
          },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 2,
            ease: 'expo.out',
          },
          0.65,
        )
      }

      if (meta) {
        opening.fromTo(
          meta,
          {
            y: 34,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 1.25,
            ease: 'power3.out',
          },
          1.55,
        )
      }

      return () => opening.kill()
    },
    {
      scope: rootRef,
      dependencies: [heroReady],
      revertOnUpdate: true,
    },
  )
}
