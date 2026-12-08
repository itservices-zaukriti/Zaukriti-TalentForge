
type Reference = { name: string; href: string; scope: string }

export type TrustProfile = {
  name: string
  href: string
  summary: string
  references: Reference[]
  markets: Reference[]
  data: string
  services: string
  interface: string
  implementation: string
  verification: string
  boundary: string
  approval: string
}

const indiaPrivacy: Reference = {
  name: 'India · DPDP Act 2023 and Rules 2025',
  href: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014&lang=2&reg=3',
  scope: 'Assess the rules and commencement dates that apply to the processing purpose, records and users in scope.',
}

const euPrivacy: Reference = {
  name: 'European Union · GDPR',
  href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng',
  scope: 'Review applicability, processing roles, lawful basis, rights and transfers for relevant EU deployments.',
}

export const trustProfiles = {
  yufern: {
    name: 'YuFern',
    href: '/yufern#standards',
    summary: 'Learning records, course access and assessment exchange.',
    references: [
      { name: '1EdTech OneRoster 1.2', href: 'https://www.1edtech.org/standards/oneroster', scope: 'Planned institution rostering, class and enrolment exchange using the agreed CSV or REST profile.' },
      { name: '1EdTech LTI 1.3 and LTI Advantage', href: 'https://www.1edtech.org/standards/lti', scope: 'Planned authenticated learning-tool launch. Grade and roster services require their own integration scope.' },
      { name: '1EdTech CASE', href: 'https://standards.1edtech.org/case/', scope: 'Planned competency and curriculum references. The institutional profile determines the selected edition.' },
      { name: '1EdTech QTI 3.0', href: 'https://www.1edtech.org/standards/qti/index', scope: 'Planned assessment package portability and validation against the institution’s selected profile.' },
    ],
    markets: [
      indiaPrivacy,
      { name: 'United States · FERPA', href: 'https://studentprivacy.ed.gov/frequently-asked-questions', scope: 'Review student education-record access and school authorization for applicable institutions.' },
      { name: 'United States · COPPA', href: 'https://www.ftc.gov/business-guidance/resources/complying-coppa-frequently-asked-questions', scope: 'Assess covered child-directed services, notice and consent with the institution and legal reviewer.' },
      euPrivacy,
    ],
    data: 'Keep institution, course, learner, enrolment, curriculum edition and assessment records traceable to their authorized sources.',
    services: 'Enforce institution roles and curriculum rights. Validate each external package or exchange against its pinned version.',
    interface: 'Make source, permitted use and educator review state visible in multilingual, keyboard-accessible workflows.',
    implementation: 'Development candidates include institution-scoped course access, source-rights checks and a study-review workflow.',
    verification: 'Twelve signed study-review database cases passed in a synthetic environment. The strict pilot replay verified catalogue preflight and course offering creation. The admissions step blocked the downstream journey.',
    boundary: '1EdTech wire-format conformance and an end-to-end institution deployment remain separate acceptance milestones.',
    approval: 'Institution authorization, curriculum and data rights, and educator sign-off. Any 1EdTech certification depends on the applicable programme and tested product profile.',
  },
  vuhalo: {
    name: 'VuHalo',
    href: '/vuhalo#standards',
    summary: 'Clinical information, consent and healthcare exchange.',
    references: [
      { name: 'HL7 FHIR R4 · 4.0.1', href: 'https://hl7.org/fhir/R4/overview.html', scope: 'Profile target for scoped clinical resource exchange. The receiving partner determines the implementation guide and version.' },
      { name: 'ASC X12N 5010', href: 'https://www.cms.gov/priorities/key-initiatives/burden-reduction/administrative-simplification/hipaa/adopted-standards-operating-rules', scope: 'Planned US partner profiles for eligibility, claims and remittance. Confirm the transaction, guide rights and trading-partner agreement.' },
      { name: 'SNOMED CT', href: 'https://www.snomed.org/what-is-snomed-ct', scope: 'Clinical concepts use approved editions and mappings selected for the deployment.' },
      { name: 'LOINC', href: 'https://loinc.org/ABOUT', scope: 'Observation terminology is selected and versioned by deployment.' },
    ],
    markets: [
      indiaPrivacy,
      { name: 'India · ABDM FHIR profiles', href: 'https://nrces.in/ndhm/fhir/r4/index.html', scope: 'Select the applicable ABDM guide and consent profile for any authorized integration.' },
      { name: 'United States · HIPAA', href: 'https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html', scope: 'Determine covered-entity or business-associate role and applicable privacy, security and breach obligations.' },
      euPrivacy,
    ],
    data: 'Distinguish patient, encounter, observation, consent, eligibility and claim records. Preserve terminology provenance and effective versions.',
    services: 'Require scoped consent and role checks. Validate healthcare and claims payloads by partner profile before transmission.',
    interface: 'Expose consent and review state clearly. Re-evaluate access when permissions change and keep clinical judgment with qualified staff.',
    implementation: 'A development candidate includes signed resource-hold and consent checks in a facility workbench.',
    verification: 'The candidate passed 23 application checks, two disposable PostgreSQL checks and five Chromium scenarios, including removal of a displayed hold after consent revocation.',
    boundary: 'The results cover an isolated workbench. Hosted acceptance, external FHIR and X12 exchange, and clinical release approval are separate gates.',
    approval: 'Confirm applicable terminology and guide rights, trading-partner acceptance, clinical and privacy sign-off, and any applicable medical software assessment.',
  },
  phalavista: {
    name: 'PhalaVista',
    href: '/phalavista#standards',
    summary: 'Accounting evidence, financial reporting and invoicing profiles.',
    references: [
      { name: 'IFRS Accounting Standards and IFRS Accounting Taxonomy', href: 'https://www.ifrs.org/products-and-services/ifrs-digital/', scope: 'Reporting reference where the entity’s jurisdiction and framework require it. The IFRS Foundation identifies its 2025 taxonomy as current for 2026 reporting.' },
      { name: 'XBRL 2.1 and Inline XBRL 1.1', href: 'https://www.xbrl.org/the-standard/what/specifications/', scope: 'Planned tagging and validation. The filing authority determines the taxonomy, permitted extensions and acceptance rules.' },
      { name: 'Peppol BIS Billing 3.0', href: 'https://docs.peppol.eu/poacc/billing/3.0/', scope: 'Partner-specific billing profile under evaluation, with its own validation and delivery gates.' },
      { name: 'OASIS UBL 2.4', href: 'https://docs.oasis-open.org/ubl/UBL-2.4.html', scope: 'Reference for planned structured invoice and credit note exchange. Select the delivery network’s required base version separately.' },
    ],
    markets: [
      { name: 'India · GST e-invoicing', href: 'https://www.gst.gov.in/', scope: 'Determine taxpayer scope, current GST rules and the authorized invoice registration process before enabling submission.' },
      { name: 'European Union · ESEF', href: 'https://eur-lex.europa.eu/eli/reg_del/2019/815/oj/eng', scope: 'Evaluate applicable issuer reporting requirements and filing taxonomy.' },
      indiaPrivacy,
    ],
    data: 'Keep source documents, ledger entries, currency, reporting periods, tax classifications and reviewer actions linked.',
    services: 'Validate balancing, effective dates and jurisdictional mapping. Keep preparation, approval and any submission in separate steps.',
    interface: 'Show document provenance and traceability to ledger values. Route uncertain mappings and approvals to the finance reviewer.',
    implementation: 'An engineering component combines a reference-ledger model with a versioned reporting-policy preview.',
    verification: 'Eight synthetic component cases passed, covering source totals, reporting periods and mapping boundaries. A separate synthetic receipt-to-review and export replay exercised the workflow.',
    boundary: 'These checks cover synthetic reporting and review. External taxonomy validation, XBRL and UBL delivery, and authorized filing remain separate.',
    approval: 'Obtain accountant or tax professional approval where required. Confirm taxonomy rights, filer authorization and the receiving authority’s validation process.',
  },
  gaalume: {
    name: 'GaaLume',
    href: '/gaalume#standards',
    summary: 'Legal document provenance, citations and professional review.',
    references: [
      { name: 'OASIS LegalDocML · Akoma Ntoso 1.0', href: 'https://docs.oasis-open.org/legaldocml/akn-core/v1.0/os/part1-vocabulary/akn-core-v1.0-os-part1-vocabulary.html', scope: 'Reference for planned structured legislative and legal document exchange. The original synthetic fixture references version 1.0. Qualification of Akoma Ntoso 2.0 Part 2 (AKN 3.1) is a separate profile decision.' },
      { name: 'OASIS LegalRuleML Core 1.0', href: 'https://docs.oasis-open.org/legalruleml/legalruleml-core-spec/v1.0/os/legalruleml-core-spec-v1.0-os.html', scope: 'Reference for representing versioned rules with provenance and a professional review boundary.' },
      { name: 'W3C PROV-O · 2013 Recommendation', href: 'https://www.w3.org/TR/prov-o/', scope: 'Provenance reference for relationships between source records, processing and review actions.' },
    ],
    markets: [
      { name: 'India · Bharatiya Sakshya Adhiniyam, 2023', href: 'https://www.indiacode.nic.in/indiacode/bitstream/123456789/20063/1/aa202347.pdf', scope: 'Qualified review of applicable treatment of electronic records, authenticity and evidence requirements.' },
      { name: 'United Kingdom · Find Case Law permissions', href: 'https://caselaw.nationalarchives.gov.uk/permissions-and-licensing', scope: 'Check publisher licensing and authorized use before computational processing or redistribution.' },
      indiaPrivacy,
    ],
    data: 'Retain jurisdiction, authority, document version, citation and pinpoint reference together with source and custody records.',
    services: 'Resolve citations against authorized sources. Record source rights and apply document schema validation before any export.',
    interface: 'Show source text, legal status and review state separately. Keep interpretation and release with authorized reviewers.',
    implementation: 'Development evidence covers source provenance, authority text and pinpoint citation workflows within a restricted scope.',
    verification: 'An authenticated read-only check exercised public-source search and pinpoint citation. A separate synthetic standards package is staged for further acceptance.',
    boundary: 'LegalDocML schema conformance, court filing, broader reviewer acceptance and production release remain separate.',
    approval: 'Confirm software and data-source rights. Obtain qualified legal review and any court or agency authorization required for the workflow.',
  },
  os: {
    name: 'Zaukriti OS',
    href: '/os#standards',
    summary: 'Shared governance, versioned interfaces and release assurance.',
    references: [
      { name: 'The TOGAF Standard · 10th Edition', href: 'https://www.opengroup.org/togaf', scope: 'Architecture reference for business, data, application and technology concerns.' },
      { name: 'OpenAPI 3.1.1', href: 'https://spec.openapis.org/oas/v3.1.1.html', scope: 'Interface design reference for HTTP APIs. Each release selects and tests its own profile.' },
      { name: 'AsyncAPI 3.0.0', href: 'https://www.asyncapi.com/docs/reference/specification/v3.0.0', scope: 'Reference for versioned event-driven contracts.' },
      { name: 'ISO/IEC 27001:2022', href: 'https://www.iso.org/standard/27001', scope: 'Information security management reference.' },
      { name: 'NIST CSF 2.0', href: 'https://www.nist.gov/cyberframework', scope: 'Cybersecurity risk and assurance reference.' },
      { name: 'ISO/IEC 42001:2023', href: 'https://www.iso.org/standard/42001', scope: 'AI management systems reference.' },
      { name: 'NIST AI RMF 1.0', href: 'https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10', scope: 'AI evaluation, risk management and human oversight reference.' },
      { name: 'WCAG 2.2 · Level AA target', href: 'https://www.w3.org/TR/WCAG22/', scope: 'Accessibility target for relevant digital interfaces. Conformance requires a review of the actual release scope.' },
    ],
    markets: [
      indiaPrivacy,
      euPrivacy,
      { name: 'European Union · AI Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng', scope: 'Assess operator role, intended use, risk category and applicable dates for the AI system in scope.' },
    ],
    data: 'Version canonical concepts, profile metadata, records of rights and approvals, and evidence provenance across product domains.',
    services: 'Separate product authorization and data scope. Bind interfaces and terminology to reviewed versions with auditable release checks.',
    interface: 'Expose permission, source and approval state in accessible role-specific workflows. Keep consequential decisions with authorized people.',
    implementation: 'Development components include a standards profile registry, trusted terminology bindings and an audit-review timeline.',
    verification: 'Eleven registry component checks, seven terminology-binding cases and ten translation-review interface tests passed within their respective development scopes.',
    boundary: 'These are component results. Cross-product integration, complete accessibility review and independent assurance require their own release evidence.',
    approval: 'Confirm the deployment’s legal and risk scope. Certification requires an independent assessment and an issued certificate covering the named entity and scope.',
  },
} satisfies Record<string, TrustProfile>

export type TrustKey = keyof typeof trustProfiles

export const claimLevels = [
  { label: 'Architecture reference', description: 'A published framework informs a design or requirement.' },
  { label: 'Implemented in development', description: 'Source evidence shows a component or workflow at a defined development revision.' },
  { label: 'Verified test scope', description: 'An executed test demonstrated the stated behavior for a specific workflow and environment.' },
  { label: 'Verified standards conformance', description: 'The named edition, operation and profile passed their applicable conformance checks.' },
  { label: 'Planned conformance', description: 'A target, integration or approval remains in the engineering and acceptance backlog.' },
  { label: 'Independent certification', description: 'An external body has issued a scoped credential. This centre reports no awarded certification.' },
]
