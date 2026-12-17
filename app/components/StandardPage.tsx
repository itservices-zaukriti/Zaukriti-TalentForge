import Link from './SiteLink'
import LeadershipStory from './LeadershipStory'
import CompanyInitiatives from './CompanyInitiatives'
import InquiryForm from './InquiryForm'
import ArchitectureReveal from './ArchitectureReveal'
import { ProductTrust } from './TrustCentre'
import { trustProfiles } from '@/lib/trust-data'
import { maturity, products } from '@/lib/site-data'
import { ArrowUpRight, Braces, Building2, CheckCircle2, CloudCog, Compass, DatabaseZap, Fingerprint, Globe2, Handshake, HeartHandshake, Languages, Layers3, Microscope, Network, Scale, ShieldCheck, Users } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  architecture: <Layers3 />, orchestration: <Network />, language: <Languages />, data: <DatabaseZap />,
  security: <ShieldCheck />, deployment: <CloudCog />, interoperability: <Braces />, governance: <Fingerprint />,
}

const content: Record<string, { eyebrow: string; title: string; intro: string }> = {
  vision: { eyebrow: 'About Zaukriti.AI', title: 'Every moment in life is an event.', intro: 'Learning. Healing. Earning. Seeking justice. We build intelligence around the moments that shape human possibility.' },
  'os': { eyebrow: 'Shared enterprise foundation', title: 'One intelligence foundation. Many specialist worlds.', intro: 'Zaukriti OS is our architectural vision for reusable, governed intelligence across independent enterprise domains.' },
  'enterprise-ai': { eyebrow: 'Enterprise transformation', title: 'Modernize what matters. Preserve what already works.', intro: 'We help organizations add governed intelligence to authorized systems, data and workflows—without assuming everything must be replaced.' },
  research: { eyebrow: 'Research & innovation', title: 'Explore broadly. Validate rigorously.', intro: 'Our research direction connects multilingual AI, domain knowledge, enterprise architecture and human accountability.' },
  leadership: { eyebrow: 'Leadership & core team', title: 'The people behind Zaukriti.AI', intro: 'Meet the directors and early team behind Zaukriti OS and four products for everyday life.' },
  partnerships: { eyebrow: 'Partnerships', title: 'Build the evidence together.', intro: 'We work with institutions, domain professionals, enterprises, researchers and technology providers who value responsible validation.' },
  demo: { eyebrow: 'Request a demo', title: 'Start with your real operating context.', intro: 'Tell us what you are trying to improve. We will respond with an evidence-conscious conversation—not a generic product pitch.' },
  pilot: { eyebrow: 'Pilot programme', title: 'From promising capability to trusted practice.', intro: 'Join a structured validation journey designed around clear scope, professional supervision and measurable learning.' },
  careers: { eyebrow: 'Careers', title: 'Work on intelligence that respects the human on the other side.', intro: 'We are interested in thoughtful builders across engineering, design, domain research and enterprise architecture.' },
  contact: { eyebrow: 'Contact', title: 'A direct line to the right conversation.', intro: 'For enterprise enquiries, institutional pilots, partnerships, investment conversations and general questions.' },
  privacy: { eyebrow: 'Privacy', title: 'Privacy should be designed in, not added later.', intro: 'This notice explains the limited information handled by the public Zaukriti.AI website.' },
  terms: { eyebrow: 'Terms', title: 'Clear boundaries for an evolving technology company.', intro: 'These public website terms distinguish information, product vision and supervised validation from professional advice or guaranteed outcomes.' },
}

export default function StandardPage({ slug }: { slug: string }) {
  const page = content[slug]
  if (!page) return null
  return <main><section className="page-hero standard-hero"><div className="eyebrow">{page.eyebrow}</div><h1>{page.title}</h1><p>{page.intro}</p></section>{renderBody(slug)}</main>
}

function renderBody(slug: string) {
  if (slug === 'vision') return <>
    <section className="section origin-grid"><div className="origin-quote">“AI is our technology.<br /><em>Human empowerment is our purpose.</em>”</div><div><p>Our journey began with two young minds observing how differently people experience language, education and social institutions across India and internationally.</p><p>The name <strong>Zaukriti Events Private Limited</strong> reflects a simple belief: every meaningful moment is an event. The company now carries that philosophy into four fundamental domains.</p></div></section>
    <CompanyInitiatives />
    <section className="section"><div className="pillar-grid">{products.map((p) => <Link href={`/${p.slug}`} key={p.slug} style={{ '--accent': p.accent } as React.CSSProperties}><span>{p.pillar}</span><h2>{p.name.replace('Zaukriti.', '')}</h2><p>{p.promise}</p><ArrowUpRight /></Link>)}</div></section>
    <section className="section story-ribbon"><div><span>Learning</span><p>A subject becomes understandable.</p></div><div><span>Healing</span><p>A family can express what matters.</p></div><div><span>Earning</span><p>Evidence becomes a useful financial picture.</p></div><div><span>Justice</span><p>A grievance finds a clearer path.</p></div></section>
  </>

  if (slug === 'os') {
    const cards = [
      ['architecture', 'Domain-agnostic core', 'Reusable orchestration with independent specialist domain engines.'], ['orchestration', 'Specialist intelligence', 'Domain capabilities stay bounded, governed and independently evolvable.'],
      ['data', 'Canonical meaning', 'Versioned data models, taxonomy and standards establish shared understanding.'], ['language', 'Multimodal interaction', 'Conversation, voice, documents and OCR across languages and modalities.'],
      ['deployment', 'Model and deployment choice', 'Model-agnostic patterns for authorized online, private-cloud and on-premises deployment.'], ['interoperability', 'Enterprise interoperability', 'Governed APIs and authorized integrations connect existing institutional systems.'],
      ['governance', 'Human authorization', 'Review, approval, auditability and accountability are architectural concerns.'], ['security', 'Isolation and trust', 'Tenant isolation, privacy and security patterns aligned to enterprise needs.'],
    ]
    return <><section className="section os-map"><div className="os-core"><span>Z</span><strong>Zaukriti OS</strong><small>Reusable intelligence foundation</small></div>{products.map((p) => <div className="os-domain" key={p.slug} style={{ '--accent': p.accent } as React.CSSProperties}><b>{p.name.split('.')[1]}</b><span>{p.pillar.split(' · ')[0]}</span></div>)}</section><ArchitectureReveal layers={cards.map(([icon, title, description]) => ({ icon: iconMap[icon], title, description }))} /><section className="section architecture-note"><Compass /><div><h2>TOGAF-aligned by principle</h2><p>We frame capability, data, application and technology concerns as a connected enterprise architecture—without disclosing confidential implementation detail.</p></div></section><ProductTrust profile={trustProfiles.os} /></>
  }

  if (slug === 'enterprise-ai') return <><section className="section transformation-path"><div><span>01</span><h3>Understand</h3><p>Map outcomes, constraints, authorized systems and semantic meaning.</p></div><div><span>02</span><h3>Overlay</h3><p>Add AI to selected workflows while preserving operational continuity.</p></div><div><span>03</span><h3>Modernize</h3><p>Move data, applications and integrations through controlled increments.</p></div><div><span>04</span><h3>Operate</h3><p>Support governed deployment, monitoring and managed AI services.</p></div></section><section className="section split-section"><div><div className="section-label">Commercial solutions</div><h2>Transformation that meets the enterprise where it is.</h2></div><div className="capability-list">{['AI overlays on authorized applications','Hybrid modernization and application migration','Semantic taxonomy and data mapping','API interoperability and custom integration','Private-cloud and on-premises deployment','Enterprise support and managed AI services'].map(x=><div key={x}><CheckCircle2 size={18}/><span>{x}</span></div>)}</div></section><section className="closing-cta"><p>Enterprise discovery</p><h2>Bring a real system and a real constraint.</h2><Link className="button button-primary" href="/demo">Request a transformation workshop</Link></section></>

  if (slug === 'research') return <><section className="section research-grid">{[['Multilingual intelligence',<Languages key="i"/>],['Domain knowledge systems',<Microscope key="i"/>],['Human–AI collaboration',<Users key="i"/>],['Trustworthy enterprise AI',<ShieldCheck key="i"/>]].map(([t,i])=><article key={String(t)}>{i}<h2>{t}</h2><p>Research questions, design experiments and supervised validation intended to strengthen practical enterprise systems.</p></article>)}</section><section className="section evidence-section"><div><div className="section-label">Public communication standard</div><h2>Our maturity language</h2><p>Every public capability should be traceable to its real status. Until product scope is independently verified, this website speaks in terms of vision, architecture and pilot intent.</p></div><div>{maturity.map(m=><article key={m.label}><span/><div><h3>{m.label}</h3><p>{m.description}</p></div></article>)}</div></section></>

  if (slug === 'leadership') return <LeadershipStory />

  if (slug === 'partnerships') return <>
    <section className="section partnership-grid">{[['Institutions',Building2],['Domain professionals',Scale],['Technology partners',Globe2],['Investors & ecosystem',Handshake]].map(([title,Icon])=><article key={String(title)}><Icon/><h2>{String(title)}</h2><p>Collaborate on evidence, responsible integration and enterprise validation.</p></article>)}</section>
    <section id="education-partnerships" className="section form-section" aria-labelledby="partnership-enquiry">
      <div>
        <h2 id="partnership-enquiry">Discuss a partnership</h2>
        <p>For education partnerships, tell us your institution, the programmes or faculty involved, and whether you’re interested in internships, product testing or online learning.</p>
        <p>For other partnerships, describe the problem you’d like to explore and how your team could take part.</p>
      </div>
      <InquiryForm intent="partnership" />
    </section>
  </>

  if (slug === 'careers') return <section id="internships" className="section form-section" aria-labelledby="internship-enquiry">
    <div>
      <Users aria-hidden="true" />
      <h2 id="internship-enquiry">Internship and career enquiries</h2>
      <p>If you’re interested in an internship, tell us your college, programme, year of study, languages and the product or kind of work you’d like to explore.</p>
      <p>For a career enquiry, tell us what you’d like to work on and what experience you’d bring.</p>
    </div>
    <InquiryForm intent="career" />
  </section>

  if (['demo','pilot','contact'].includes(slug)) return <section className="section form-section"><div>{slug === 'pilot' ? <HeartHandshake/> : <Globe2/>}<h2>Tell us enough to route the conversation well.</h2><p>We will not use your enquiry to claim a partnership, customer relationship or endorsement.</p></div><InquiryForm intent={slug as 'demo'|'pilot'|'contact'}/></section>

  if (slug === 'privacy') return <section className="section policy"><p><strong>Effective:</strong> 8 December 2026</p><h2>Information you choose to send</h2><p>The public website does not store enquiry form submissions. The form opens your email application and you choose whether to send the message to hello@zaukriti.ai. Your email provider’s terms apply.</p><h2>Technical information</h2><p>Hosting providers may process basic request data needed to deliver and secure the website. We do not enable advertising trackers or cross-site profiling in this release.</p><h2>Purpose and retention</h2><p>If you email us, we use the information to respond, evaluate the relevant business conversation and meet legal obligations. Retention depends on the nature of that conversation.</p><h2>Your choices</h2><p>You may ask about, correct or request deletion of personal information by emailing hello@zaukriti.ai, subject to applicable law and legitimate record-keeping needs.</p><h2>Scope</h2><p>Product pilots and enterprise deployments require their own specific privacy notices, agreements and security reviews. This notice covers only the public website.</p></section>

  if (slug === 'terms') return <section className="section policy"><p><strong>Effective:</strong> 8 December 2026</p><h2>Informational website</h2><p>This website presents Zaukriti.AI’s company philosophy, architecture, product direction and opportunities for supervised pilots. It does not itself provide clinical, financial, legal or educational professional advice.</p><h2>Capability and maturity</h2><p>Product descriptions may include current research, private alpha or pilot intentions, enterprise development and future vision. They are not guarantees of availability, fitness, certification, regulatory approval or outcomes.</p><h2>Professional responsibility</h2><p>Qualified professionals and authorized institutions remain responsible for decisions in regulated or high-impact settings. Zaukriti.AI products are not presented as autonomous replacements for professional judgement.</p><h2>Intellectual property</h2><p>Brand names, product names, original visual material and website content belong to Zaukriti Events Private Limited or their respective authorized owners. No licence is granted except ordinary access to the website.</p><h2>Contact</h2><p>Questions about these terms may be sent to hello@zaukriti.ai.</p></section>

  return null
}
