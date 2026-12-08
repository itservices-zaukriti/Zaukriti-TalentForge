export type Product = {
  slug: string
  name: string
  pillar: string
  kicker: string
  promise: string
  summary: string
  status: string
  accent: string
  capabilities: string[]
  audiences: string[]
  scenes: { time: string; title: string; copy: string }[]
}

export const products: Product[] = [
  {
    slug: 'yufern',
    name: 'Zaukriti.YuFern',
    pillar: 'Jnanam · Knowledge',
    kicker: 'Global Education & Academic Intelligence',
    promise: 'Let understanding travel further than language.',
    summary: 'A multilingual academic intelligence vision for learners, educators and institutions—designed to connect teaching, assessment, curriculum and international pathways with human oversight.',
    status: 'In enterprise development. Educator review and learner feedback are being validated.',
    accent: '#49d8ff',
    capabilities: ['Multilingual AI tutor experiences', 'Institutional academic management', 'Assessment and curriculum intelligence', 'Educational multimedia workflows', 'International academic pathways', 'Enterprise education interoperability'],
    audiences: ['Learners and families', 'Schools and universities', 'Education networks', 'Academic technology partners'],
    scenes: [
      { time: '00–12s', title: 'The unfamiliar page', copy: 'A learner meets a subject and a language that do not yet feel like home.' },
      { time: '12–28s', title: 'Meaning, re-expressed', copy: 'A supervised tutor experience reshapes the explanation around the learner’s language and pace.' },
      { time: '28–44s', title: 'The institution sees the journey', copy: 'Educators connect curriculum, assessment and support without losing professional judgement.' },
      { time: '44–60s', title: 'Understanding moves', copy: 'The same learner steps toward a wider academic world with clarity and confidence.' },
    ],
  },
  {
    slug: 'vuhalo',
    name: 'Zaukriti.VuHalo',
    pillar: 'Arogyam · Well-being',
    kicker: 'Healthcare & Clinical Intelligence',
    promise: 'Help every person be heard when health matters.',
    summary: 'A professionally supervised healthcare intelligence vision connecting patient journeys, multilingual communication, clinical documentation and provider collaboration.',
    status: 'In enterprise development. Appointment and caregiver workflows are being evaluated under controlled conditions.',
    accent: '#55e6b5',
    capabilities: ['Multilingual patient communication', 'Appointment and journey workflows', 'Clinical documentation support', 'Provider and hospital collaboration', 'Interoperability-ready architecture', 'Specialist AI under professional supervision'],
    audiences: ['Patients and families', 'Clinicians and care teams', 'Hospitals and health networks', 'Interoperability partners'],
    scenes: [
      { time: '00–12s', title: 'Words fail at the doorway', copy: 'A family knows what they feel, but not how to express it in an unfamiliar clinical language.' },
      { time: '12–28s', title: 'A clearer conversation', copy: 'Their account is translated and structured for review—without pretending to replace a clinician.' },
      { time: '28–44s', title: 'The care team connects', copy: 'Appointments, records and professional collaboration come together around the patient journey.' },
      { time: '44–60s', title: 'Human care stays central', copy: 'Technology reduces friction; qualified professionals remain responsible for decisions.' },
    ],
  },
  {
    slug: 'phalavista',
    name: 'Zaukriti.PhalaVista',
    pillar: 'Artham · Prosperity',
    kicker: 'Finance, Accounting & Global Trade Intelligence',
    promise: 'Turn scattered evidence into financial understanding.',
    summary: 'A conversational financial intelligence vision for documents, reconciliation, professional collaboration, enterprise systems and international trade.',
    status: 'In enterprise development. A prototype has exercised receipt review and accounting collaboration using sample data.',
    accent: '#ffcb68',
    capabilities: ['Conversational accounting', 'Receipt and invoice intelligence', 'Multilingual document understanding', 'Reconciliation and evidence trails', 'Tax and professional collaboration', 'ERP and trade interoperability'],
    audiences: ['Individuals and entrepreneurs', 'Finance teams', 'Accounting professionals', 'Trade and ERP partners'],
    scenes: [
      { time: '00–12s', title: 'A journey in fragments', copy: 'Receipts, transfers and expenses collect across languages, formats and borders.' },
      { time: '12–28s', title: 'Evidence becomes legible', copy: 'Documents are organized into an explainable, reviewable financial picture.' },
      { time: '28–44s', title: 'People work from one truth', copy: 'Owners, finance teams and professionals collaborate with context and traceability.' },
      { time: '44–60s', title: 'Confidence crosses borders', copy: 'A clearer operating view supports better decisions across enterprise and trade.' },
    ],
  },
  {
    slug: 'gaalume',
    name: 'Zaukriti.GaaLume',
    pillar: 'Dharmam · Justice',
    kicker: 'Law, Justice & Governance Intelligence',
    promise: 'Make institutions easier to understand—and people easier to hear.',
    summary: 'A multilingual legal and governance intelligence vision supporting evidence understanding, professional collaboration, compliance and institutional workflows.',
    status: 'In enterprise development. Legal collaboration and evidence workflows are areas of ongoing development.',
    accent: '#c7a6ff',
    capabilities: ['Accessible legal information', 'Multilingual evidence interpretation', 'Professional legal collaboration', 'Corporate compliance workflows', 'Regulatory intelligence', 'Human rights and institutional processes'],
    audiences: ['Individuals and communities', 'Legal professionals', 'Enterprises and compliance teams', 'Public-interest institutions'],
    scenes: [
      { time: '00–12s', title: 'A grievance without a path', copy: 'A person has something important to say but cannot navigate the language or process.' },
      { time: '12–28s', title: 'The account becomes clearer', copy: 'Documents and statements are organized for human understanding and professional review.' },
      { time: '28–44s', title: 'Institutions gain context', copy: 'Legal and compliance teams work with structured evidence, provenance and auditability.' },
      { time: '44–60s', title: 'Dignity remains the measure', copy: 'The system supports access and comprehension without replacing legal professionals.' },
    ],
  },
]

export const navigation = [
  { label: 'Vision', href: '/vision' },
  { label: 'Products', href: '/#products' },
  { label: 'Zaukriti OS', href: '/os' },
  { label: 'Enterprise AI', href: '/enterprise-ai' },
  { label: 'Research', href: '/research' },
  { label: 'Company', href: '/leadership' },
  { label: 'Trust Centre', href: '/trust' },
]

export const maturity = [
  { label: 'Demonstrable', description: 'Shown only when a capability has current, verified evidence.' },
  { label: 'Private alpha / pilot', description: 'Available to selected participants for supervised validation.' },
  { label: 'In enterprise development', description: 'Being designed or built; availability is not yet committed.' },
  { label: 'Future vision', description: 'A strategic direction, not a promise of present functionality.' },
]

export const routes = [
  'vision', 'yufern', 'vuhalo', 'phalavista', 'gaalume', 'os',
  'enterprise-ai', 'research', 'leadership', 'partnerships', 'demo', 'pilot',
  'careers', 'contact', 'privacy', 'terms', 'trust',
]
