'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Children, useEffect, useId, useRef, useState, type ReactNode } from 'react'

export default function ProductStoryRail({ children }: { children: ReactNode }) {
  const rail = useRef<HTMLOListElement>(null)
  const id = useId()
  const [active, setActive] = useState(0)
  const cards = Children.toArray(children)

  useEffect(() => {
    const list = rail.current
    if (!list) return
    const sync = () => {
      if (list.scrollWidth > list.clientWidth && list.scrollLeft >= list.scrollWidth - list.clientWidth - 2) { setActive(list.children.length - 1); return }
      const start = list.getBoundingClientRect().left
      const elements = Array.from(list.children)
      if (!elements.length) return
      const closest = elements.reduce((best, el, index) =>
        Math.abs(el.getBoundingClientRect().left - start) < Math.abs(elements[best].getBoundingClientRect().left - start) ? index : best, 0)
      setActive(closest)
    }
    const observer = new ResizeObserver(sync)
    observer.observe(list)
    list.addEventListener('scroll', sync, { passive: true })
    list.parentElement?.setAttribute('data-controls-ready', '')
    sync()
    return () => {
      list.parentElement?.removeAttribute('data-controls-ready')
      observer.disconnect()
      list.removeEventListener('scroll', sync)
    }
  }, [])

  function go(index: number) {
    const list = rail.current
    const card = list?.children[index]
    if (!list || !card) return
    const left = card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft
    list.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <div className="story-rail">
    <div className="story-rail-controls">
      <button type="button" aria-label="Previous product story" aria-controls={id}
        aria-disabled={active === 0} onClick={() => go(active - 1)}><ArrowLeft aria-hidden="true" /></button>
      <p aria-live="polite">{active + 1} of {cards.length}</p>
      <button type="button" aria-label="Next product story" aria-controls={id}
        aria-disabled={active === cards.length - 1} onClick={() => go(active + 1)}><ArrowRight aria-hidden="true" /></button>
    </div>
    <ol ref={rail} id={id} className="story-rail-list" aria-label="Flagship product stories" data-native-scroll>
      {cards.map((card, index) => <li key={index}>{card}</li>)}
    </ol>
  </div>
}
