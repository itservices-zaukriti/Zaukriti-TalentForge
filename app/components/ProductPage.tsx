import Link from './SiteLink'
import CinematicMotion from './CinematicMotion'
import { ProductTrust } from './TrustCentre'
import { trustProfiles } from '@/lib/trust-data'
import { Product } from '@/lib/site-data'
import { ArrowUpRight, CheckCircle2, Play } from 'lucide-react'

export default function ProductPage({ product }: { product: Product }) {
  const trust = Object.entries(trustProfiles).find(([key]) => key === product.slug)?.[1]
  return (
    <main data-cinematic style={{ '--accent': product.accent } as React.CSSProperties}>
      <CinematicMotion />
      <section className="product-hero page-hero" data-cinematic-hero>
        <div className="eyebrow">{product.pillar}</div>
        <h1 data-cinematic-title>{product.name}</h1>
        <p className="hero-kicker">{product.kicker}</p>
        <h2>{product.promise}</h2>
        <p>{product.summary}</p>
        <div className="hero-actions"><Link className="button button-primary" href="/pilot">Explore a pilot</Link><Link className="text-link" href="/os">Built on Zaukriti OS <ArrowUpRight size={16} /></Link></div>
        <div className="product-orbit" data-parallax aria-hidden="true"><span /><span /><i /></div>
      </section>

      <section className="section split-section">
        <div>
          <div className="section-label">Product maturity</div>
          <h2>Capabilities in scope</h2>
          <p>{product.status}</p>
          <p>The capabilities listed here describe the product direction. Qualified partners can ask about demonstrations and supervised validation.</p>
        </div>
        <div className="capability-list">{product.capabilities.map((item) => <div key={item}><CheckCircle2 size={18} /><span>{item}</span></div>)}</div>
      </section>

      {trust && <ProductTrust profile={trust} />}

      <section id="storyboard" className="section storyboard-section" data-cinematic-reveal>
        <div className="section-heading"><div><div className="section-label"><Play size={15} /> 60-second film storyboard</div><h2>{product.promise}</h2></div><p>An illustrative story inspired by a common human experience. The scenes depict the product vision.</p></div>
        <div className="storyboard">{product.scenes.map((scene, index) => (
          <article key={scene.time} style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}>
            <span>{scene.time}</span><div className="frame-visual"><i /> <b>{index + 1}</b></div><h3>{scene.title}</h3><p>{scene.copy}</p>
          </article>
        ))}</div>
      </section>

      <section className="section audience-band">
        <div><div className="section-label">Designed to connect</div><h2>One product vision. Multiple human perspectives.</h2></div>
        <div className="chip-cloud">{product.audiences.map((item) => <span key={item}>{item}</span>)}</div>
      </section>

      <section className="closing-cta"><p>Validation before amplification</p><h2>Help shape a system worthy of the domain.</h2><p>Zaukriti.AI invites qualified institutions, professionals and technology partners into supervised pilots and enterprise validation.</p><Link href="/pilot" className="button button-primary">Join the pilot programme</Link></section>
    </main>
  )
}
