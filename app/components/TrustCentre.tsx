
import { ArrowUpRight, ChevronDown, Fingerprint, Layers3, ShieldCheck } from 'lucide-react'
import { claimLevels, trustProfiles, type TrustProfile } from '@/lib/trust-data'
import Link from './SiteLink'

function References({ items }: { items: TrustProfile['references'] }) {
  return <ul className="trust-references">{items.map(item =>
    <li key={item.name}><a href={item.href}>{item.name}</a><p>{item.scope}</p></li>,
  )}</ul>
}

export function ProductTrust({ profile }: { profile: TrustProfile }) {
  const architecture = profile.name === 'Zaukriti OS'
  return <section className="section trust-profile" id="standards" aria-labelledby="product-standards">
    <div className="trust-profile-header">
      <div>
        <h2 id="product-standards">{architecture ? 'Governance & architecture' : 'Standards & interoperability'}</h2>
        <p>{profile.summary}</p>
      </div>
      <Link className="text-link" href="/trust">Enterprise Trust Centre <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>
    <div className="trust-evidence">
      <article><h3>Implemented in development</h3><p>{profile.implementation}</p></article>
      <article><h3>Verified test scope</h3><p>{profile.verification}</p><p className="trust-boundary">{profile.boundary}</p></article>
    </div>
    <div className="trust-details">
      <details>
        <summary>Standards and versions <ChevronDown size={18} aria-hidden="true" /></summary>
        <References items={profile.references} />
      </details>
      <details>
        <summary>Markets and regulatory references <ChevronDown size={18} aria-hidden="true" /></summary>
        <References items={profile.markets} />
      </details>
      <details>
        <summary>Canonical data, services and interfaces <ChevronDown size={18} aria-hidden="true" /></summary>
        <dl className="trust-layers">
          <div><dt>Canonical data and terminology</dt><dd>{profile.data}</dd></div>
          <div><dt>Backend and API requirements</dt><dd>{profile.services}</dd></div>
          <div><dt>Frontend and professional workflows</dt><dd>{profile.interface}</dd></div>
        </dl>
      </details>
      <details>
        <summary>External assurance and professional approval <ChevronDown size={18} aria-hidden="true" /></summary>
        <p>{profile.approval}</p>
      </details>
    </div>
  </section>
}

const assurance = [
  { icon: ShieldCheck, title: 'Security and privacy', copy: 'Release review covers authorization, privacy obligations, retention and auditability in the deployment scope.' },
  { icon: Layers3, title: 'Accessible interoperability', copy: 'Profile, version, terminology rights and receiving-system acceptance define each integration. Accessibility is assessed against the interface people use.' },
  { icon: Fingerprint, title: 'Responsible AI', copy: 'Evaluation, source provenance and qualified human review guide the use of AI in consequential workflows.' },
]

export default function TrustCentre() {
  return <main className="trust-centre">
    <section className="page-hero trust-hero">
      <div className="trust-hero-content">
        <h1>Enterprise <em>Trust Centre</em></h1>
        <p>Standards, regulatory applicability and interoperability across the Zaukriti product portfolio.</p>
        <div className="hero-actions">
          <Link className="button button-primary" href="#product-evidence">Explore product evidence</Link>
          <Link className="button button-ghost" href="/contact">Request a due diligence discussion</Link>
        </div>
      </div>
      <aside className="trust-hero-note">
        <ShieldCheck size={25} aria-hidden="true" />
        <strong>186 engineering controls</strong>
        <p>Programme scope as of 8 December 2026. Product pages identify the evidence available for each published claim.</p>
      </aside>
    </section>

    <section className="section trust-directory" id="product-evidence" aria-labelledby="product-evidence-heading">
      <h2 id="product-evidence-heading">Product standards and evidence</h2>
      <div className="trust-directory-list">
        {Object.values(trustProfiles).map(profile => <Link href={profile.href} key={profile.name} className="trust-directory-link">
          <span><strong>{profile.name}</strong><span>{profile.summary}</span></span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>)}
      </div>
    </section>

    <section className="section trust-method" aria-labelledby="trust-method-heading">
      <div>
        <h2 id="trust-method-heading">How to read our claims</h2>
        <p>Applicability depends on the market, organization, data and intended use. Each test result applies to the stated workflow and environment.</p>
      </div>
      <dl>{claimLevels.map(level => <div key={level.label}><dt>{level.label}</dt><dd>{level.description}</dd></div>)}</dl>
    </section>

    <section className="section trust-assurance" aria-labelledby="trust-assurance-heading">
      <h2 id="trust-assurance-heading">Shared release requirements</h2>
      <div>{assurance.map(({ icon: Icon, title, copy }) => <article key={title}>
        <Icon size={21} aria-hidden="true" /><h3>{title}</h3><p>{copy}</p>
      </article>)}</div>
      <Link className="text-link" href="/os#standards">Explore OS governance and architecture <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </section>
  </main>
}
