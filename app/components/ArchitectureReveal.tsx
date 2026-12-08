import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export default function ArchitectureReveal({ layers }: {
  layers: { title: string; description: string; icon: ReactNode }[]
}) {
  return <section className="section architecture-reveal" aria-labelledby="architecture-layers">
    <h2 id="architecture-layers">Explore the architecture</h2>
    <div className="architecture-layers">
      {layers.map((layer, index) => <details name="architecture-layer" key={layer.title} open={index === 0}>
        <summary>
          <span className="architecture-icon" aria-hidden="true">{layer.icon}</span>
          <span>{layer.title}</span>
          <ChevronDown aria-hidden="true" />
        </summary>
        <p>{layer.description}</p>
      </details>)}
    </div>
  </section>
}
