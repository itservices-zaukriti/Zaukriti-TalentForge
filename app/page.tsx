import Image from 'next/image'
import './home-logos.css'
import Link from './components/SiteLink'
import CinematicMotion from './components/CinematicMotion'
import IntelligenceField from './components/IntelligenceField'
import ProductStoryRail from './components/ProductStoryRail'
import { ArrowDown, ArrowUpRight, Building2, CheckCircle2, Clapperboard, Globe2, GraduationCap, Handshake, Layers3, Play, Sparkles, Users } from 'lucide-react'
import { maturity, products } from '@/lib/site-data'

export default function Home() {
  return <main className="home-page" data-cinematic>
    <CinematicMotion smooth />
    <section className="home-hero" data-cinematic-hero>
      <div className="cinematic-parallax" data-parallax><Image className="hero-image" src="/brand/intelligence-without-boundaries.webp" alt="A student, family, professional and citizen connected by one luminous intelligence foundation" fill preload sizes="100vw" /></div>
      <div className="hero-scrim" />
      <div className="hero-content">
        <div className="eyebrow"><span /> Human-centric enterprise AI</div>
        <h1 data-cinematic-title>Intelligence<br /><em>Without Boundaries</em></h1>
        <p>One governed intelligence foundation. Four human worlds. Built to make learning, healing, earning and seeking justice more understandable.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/demo">Request a private demo</Link><Link className="button button-ghost" href="/vision">Discover our story</Link></div>
      </div>
      <a className="scroll-cue" href="#philosophy"><ArrowDown /> <span>Begin the journey</span></a>
      <div className="hero-note"><span>India → Global</span><p>AI is our technology.<br/>Human empowerment is our purpose.</p></div>
    </section>

    <section id="philosophy" className="section philosophy-section">
      <div className="section-label">A philosophy for consequential moments</div>
      <h2 data-cinematic-reveal>Every moment in life is an event.</h2>
      <div className="philosophy-copy"><p>Not only celebrations or gatherings. The moments that shape a life: when someone learns, seeks care, builds prosperity or asks to be heard.</p><p>Zaukriti.AI exists to make the systems around those moments more intelligent—and more human.</p></div>
      <div className="philosophy-line" />
    </section>

    <section id="products" className="section products-section">
      <div className="section-heading"><div><div className="section-label">Four flagship product visions</div><h2>Different domains.<br/>One human purpose.</h2></div><p>Each product is designed as an independent specialist intelligence environment, connected by shared architecture and governed by people.</p></div>
      <div className="product-grid">
        {products.map((product, index) => (
          <Link href={`/${product.slug}`} className="product-card" key={product.slug} style={{ '--accent': product.accent } as React.CSSProperties}>
            <span className="product-index">0{index + 1}</span>
            <div className="product-card-logo">
              <Image src={`/brand/products/${product.slug}.webp`} width={128} height={128} alt="" />
            </div>
            <small>{product.pillar}</small>
            <h3>{product.name}</h3>
            <p>{product.kicker}</p>
            <strong>{product.promise}</strong>
            <ArrowUpRight className="card-arrow" />
          </Link>
        ))}
      </div>
    </section>

    <section className="foundation-section">
      <IntelligenceField />
      <div className="foundation-visual" role="group" aria-label="Four products connected by Zaukriti OS">
        <div className="foundation-logo foundation-hub">
          <Image src="/brand/products/zaukriti-ai.webp" width={166} height={166} alt="Zaukriti.AI" />
        </div>
        {products.map((product) => (
          <Link href={`/${product.slug}`} className="foundation-logo foundation-node" key={product.slug}
            data-product={product.slug} aria-label={product.name} style={{ '--accent': product.accent } as React.CSSProperties}>
            <Image src={`/brand/products/${product.slug}.webp`} width={104} height={104} alt="" />
          </Link>
        ))}
      </div>
      <div className="foundation-copy"><div className="section-label">The shared foundation</div><h2 data-cinematic-reveal>Zaukriti OS</h2><p>Our architectural vision for domain-agnostic orchestration, specialist engines, multilingual interaction, canonical meaning and enterprise-grade human oversight.</p><ul><li><Layers3/>One reusable intelligence foundation</li><li><Globe2/>Model and deployment choice</li><li><Users/>Human review and authorization</li><li><CheckCircle2/>Auditability, privacy and isolation</li></ul><Link className="text-link" href="/os">Explore the architecture <ArrowUpRight size={16}/></Link></div>
    </section>

    <section className="section story-preview">
      <div className="section-heading"><div><div className="section-label"><Play size={15}/> Human stories, told with care</div><h2>Technology begins with lived experience.</h2></div><p>Original 60-second film storyboards translate four anonymized moments into responsible product narratives.</p></div>
      <ProductStoryRail>
        {products.map((product, index) =>
          <Link href={`/${product.slug}#storyboard`} key={product.slug} className="story-panel" style={{
            '--accent': product.accent,
            '--story-position': ['10% 80%', '70% 20%', '99% 48%', '100% 94%'][index],
          } as React.CSSProperties}>
            <div className="story-panel-art" aria-hidden="true"><Clapperboard /></div>
            <div className="story-panel-content">
              <span className="story-product">{product.name}</span>
              <strong>{product.promise}</strong>
              <p>{product.scenes[0].copy}</p>
              <span className="story-link-label">Read the storyboard</span>
            </div>
          </Link>,
        )}
      </ProductStoryRail>
    </section>

    <section className="section maturity-section">
      <div><div className="section-label">Evidence before ambition</div><h2>Clear about what is real, what is being tested and what comes next.</h2><p>We do not claim unverified certifications, production readiness, institutional partnerships or guaranteed professional outcomes.</p><Link className="button button-ghost" href="/research">Our research standard</Link></div>
      <div className="maturity-list">{maturity.map((item,index)=><article key={item.label}><span>{index+1}</span><div><h3>{item.label}</h3><p>{item.description}</p></div></article>)}</div>
    </section>

    <section className="pathways-section"><div className="section-label">Choose your path</div><h2>Bring your perspective.</h2><div className="pathway-grid">
      <Link href="/#products"><Users/><span>Individuals and families</span><ArrowUpRight/></Link>
      <Link href="/demo"><Building2/><span>Enterprise leaders</span><ArrowUpRight/></Link>
      <Link href="/pilot"><GraduationCap/><span>Institutions</span><ArrowUpRight/></Link>
      <Link href="/partnerships"><Handshake/><span>Technology partners</span><ArrowUpRight/></Link>
      <Link href="/contact"><Sparkles/><span>Investors & ecosystem</span><ArrowUpRight/></Link>
    </div></section>

    <section className="closing-cta home-closing"><p>Intelligence Without Boundaries</p><h2>What human moment could your institution transform?</h2><div><Link className="button button-primary" href="/demo">Request a demo</Link><Link className="button button-ghost" href="/pilot">Join a pilot</Link></div></section>
  </main>
}
