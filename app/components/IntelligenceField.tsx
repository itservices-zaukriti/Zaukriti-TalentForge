import type { CSSProperties } from 'react'

const particles = Array.from({ length: 28 }, (_, index) => ({
  x: 5 + ((index * 37 + 11) % 90),
  y: 5 + ((index * 53 + 7) % 88),
  size: 2 + (index % 3),
  drift: ((index * 17) % 45) - 22,
  tone: ['#52d9ff', '#c0a6ff', '#f6c576'][index % 3],
}))

export default function IntelligenceField() {
  return <div className="intelligence-field" aria-hidden="true">
    <span />
    {particles.map((particle, index) => <i key={index} data-drift={particle.drift} style={{
      '--x': `${particle.x}%`,
      '--y': `${particle.y}%`,
      '--size': `${particle.size}px`,
      '--tone': particle.tone,
    } as CSSProperties} />)}
  </div>
}
