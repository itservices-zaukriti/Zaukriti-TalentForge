'use client'

import { useEffect } from 'react'
import 'lenis/dist/lenis.css'

const desktopMotion = '(min-width: 981px) and (min-height: 560px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function CinematicMotion({ smooth = false }: { smooth?: boolean }) {
  useEffect(() => {
    const reducedData = matchMedia('(prefers-reduced-data: reduce)')
    const viewport = matchMedia(desktopMotion)
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection
    let generation = 0
    let dispose: (() => void) | undefined

    function update() {
      const token = ++generation
      dispose?.()
      dispose = undefined
      if (!viewport.matches || reducedData.matches || connection?.saveData) return
      const root = document.querySelector<HTMLElement>('[data-cinematic]')
      if (!root) return

      void Promise.all([import('gsap'), import('gsap/dist/ScrollTrigger'), smooth ? import('lenis') : null])
        .then(([{ gsap }, { ScrollTrigger }, lenis]) => {
          if (token !== generation) return
          gsap.registerPlugin(ScrollTrigger)

          const context = gsap.context(() => {
            const hero = root.querySelector('[data-cinematic-hero]')
            if (hero) {
              gsap.fromTo('[data-cinematic-title]', { y: 10, opacity: 0.78 }, {
                y: 0, opacity: 1, duration: 0.75, ease: 'power2.out', clearProps: 'transform,opacity',
              })
              const visual = hero.querySelector('[data-parallax]')
              if (visual) gsap.fromTo(visual, { yPercent: -2 }, {
                yPercent: 7, ease: 'none',
                scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
              })
            }

            root.querySelectorAll('[data-cinematic-reveal]').forEach((element) => {
              gsap.fromTo(element, { y: 18, opacity: 0.78 }, {
                y: 0, opacity: 1, ease: 'none',
                scrollTrigger: { trigger: element, start: 'top 94%', end: 'top 65%', scrub: true },
              })
            })

            const field = root.querySelector('.intelligence-field')
            if (field) gsap.to(field.querySelectorAll('i'), {
              y: (_index, particle) => Number(particle.dataset.drift),
              opacity: 1, ease: 'none',
              scrollTrigger: { trigger: field, start: 'top 95%', end: 'bottom 18%', scrub: true },
            })
          }, root)

          const scroller = lenis ? new lenis.default({
            autoRaf: false,
            smoothWheel: true,
            syncTouch: false,
            prevent: (element) => Boolean(element.closest('[data-native-scroll]')),
          }) : null
          const tick = (seconds: number) => scroller?.raf(seconds * 1000)
          const updateScroll = () => ScrollTrigger.update()
          if (scroller) {
            scroller.on('scroll', updateScroll)
            gsap.ticker.add(tick)
            root.dataset.smoothScroll = 'active'
          }
          root.dataset.cinematicReady = 'true'
          dispose = () => {
            if (scroller) {
              gsap.ticker.remove(tick)
              scroller.off('scroll', updateScroll)
              scroller.destroy()
            }
            context.revert()
            delete root.dataset.smoothScroll
            delete root.dataset.cinematicReady
          }
        })
        .catch(() => { /* Static content and native scrolling are already available. */ })
    }

    viewport.addEventListener('change', update)
    reducedData.addEventListener('change', update)
    connection?.addEventListener('change', update)
    update()
    return () => {
      generation += 1
      viewport.removeEventListener('change', update)
      reducedData.removeEventListener('change', update)
      connection?.removeEventListener('change', update)
      dispose?.()
    }
  }, [smooth])

  return null
}
