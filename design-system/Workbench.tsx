'use client'

import { useEffect, useState } from 'react'
import { ChatComposer, ConfirmationDialog, DataTable, EvidenceInput, Feedback, Field, Status, Timeline, type EvidenceKind } from './primitives'
import './tokens.css'
import './components.css'
import './workbench.css'

const domains = {
  YuFern: { roles: ['Learner', 'Educator'], item: 'Curriculum evidence', sample: 'Example assessment' },
  VuHalo: { roles: ['Care coordinator', 'Clinician'], item: 'Care journey note', sample: 'Example appointment note' },
  PhalaVista: { roles: ['Finance contributor', 'Accounting reviewer'], item: 'Receipt evidence', sample: 'Example expense review' },
  GaaLume: { roles: ['Case contributor', 'Legal reviewer'], item: 'Case material', sample: 'Example evidence review' },
  'Zaukriti OS': { roles: ['Workflow operator', 'Governance reviewer'], item: 'Workflow change', sample: 'Example routing policy' },
}
type Domain = keyof typeof domains
type Stage = 'Draft' | 'In review' | 'Approved'
type Mode = 'loading' | 'empty' | 'error' | 'ready'

function isDomain(value: string): value is Domain {
  return Object.hasOwn(domains, value)
}

export default function Workbench() {
  const [domain, setDomain] = useState<Domain>('YuFern')
  const [reviewer, setReviewer] = useState(false)
  const [theme, setTheme] = useState('light')
  const [rtl, setRtl] = useState(false)

  return <main className="zds zd-workbench" data-theme={theme} dir={rtl ? 'rtl' : 'ltr'}>
    <header className="zd-workbench-header">
      <div><h1>Zaukriti Design System</h1><p>Local interface preview with synthetic data.</p></div>
      <div className="zd-actions">
        <button className="zd-button zd-button-secondary" type="button" aria-pressed={theme === 'dark'}
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>Dark theme</button>
        <button className="zd-button zd-button-secondary" type="button" aria-pressed={rtl}
          onClick={() => setRtl(!rtl)}>Right-to-left layout</button>
      </div>
    </header>
    <div className="zd-toolbar">
      <Field label="Product">{attributes => <select {...attributes} value={domain} onChange={event => {
        const next = event.currentTarget.value
        if (!isDomain(next)) return
        setDomain(next)
        setReviewer(false)
      }}>{Object.keys(domains).map(name => <option key={name}>{name}</option>)}</select>}</Field>
      <Field label="Role">{attributes => <select {...attributes} value={reviewer ? 'reviewer' : 'contributor'}
        onChange={event => setReviewer(event.currentTarget.value === 'reviewer')}>
        <option value="contributor">{domains[domain].roles[0]}</option>
        <option value="reviewer">{domains[domain].roles[1]}</option>
      </select>}</Field>
    </div>
    {rtl && <p className="zd-language-example" lang="ar" dir="rtl">مثال على نص متعدد اللغات</p>}
    <Workspace key={domain} domain={domain} reviewer={reviewer} />
  </main>
}

function Workspace({ domain, reviewer }: { domain: Domain; reviewer: boolean }) {
  const context = domains[domain]
  const [stage, setStage] = useState<Stage>('Draft')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [kind, setKind] = useState<EvidenceKind>('document')
  const [evidence, setEvidence] = useState<{ kind: EvidenceKind; name: string } | null>(null)
  const [error, setError] = useState('')
  const [messages, setMessages] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [mode, setMode] = useState<Mode>('ready')
  const matched = context.sample.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
    && (filter === 'all' || filter === stage)

  useEffect(() => {
    if (mode !== 'loading') return
    const timeout = window.setTimeout(() => setMode('ready'), 1000)
    return () => window.clearTimeout(timeout)
  }, [mode])

  return <div className="zd-workspace-grid">
    <section className="zd-workspace-panel zd-review-panel" aria-labelledby="review-heading">
      <h2 id="review-heading">{domain} review dashboard</h2>
      <div className="zd-toolbar">
        <Field label="Search records">{attributes => <input {...attributes} type="search" dir="auto" value={query} onChange={event => setQuery(event.target.value)} />}</Field>
        <Field label="Filter by status">{attributes => <select {...attributes} value={filter} onChange={event => setFilter(event.target.value)}>
          {['all', 'Draft', 'In review', 'Approved'].map(value => <option key={value} value={value}>{value === 'all' ? 'All statuses' : value}</option>)}
        </select>}</Field>
        <Field label="Preview data state">{attributes => <select {...attributes} value={mode} onChange={event => setMode(event.target.value as Mode)}>
          <option value="ready">Ready</option><option value="loading">Loading</option>
          <option value="empty">Empty</option><option value="error">Error</option>
        </select>}</Field>
      </div>
      {mode === 'loading' ? <Feedback state="loading" title="Loading review records" />
        : mode === 'error' ? <Feedback state="error" title="Review records could not load"><button className="zd-button zd-button-secondary" onClick={() => setMode('loading')}>Retry</button></Feedback>
        : mode === 'empty' || !matched ? <Feedback state="empty" title="No records match this view" />
        : <DataTable caption="Review records" columns={['Record', 'Owner', 'Status']} rows={[{
          id: 'example', cells: [context.sample, reviewer ? context.roles[1] : context.roles[0], <Status tone={stage === 'Approved' ? 'success' : stage === 'In review' ? 'warning' : 'neutral'}>{stage}</Status>],
        }]} />}
      <div className="zd-actions">
        {stage === 'Draft' && !reviewer && <button className="zd-button" type="button" onClick={() => setStage('In review')}>Request review</button>}
        {stage === 'In review' && reviewer && <button className="zd-button" type="button" onClick={() => setDialogOpen(true)}>Review approval</button>}
        {stage === 'Approved' && <Feedback state="confirmation" title="Example approval recorded" />}
      </div>
      <ConfirmationDialog title="Approve this example?" open={dialogOpen && reviewer && stage === 'In review'}
        action="Approve example" onCancel={() => setDialogOpen(false)} onConfirm={() => { setDialogOpen(false); setStage('Approved') }}>
        Approval updates the local example timeline.
      </ConfirmationDialog>
    </section>

    <section className="zd-workspace-panel" aria-labelledby="evidence-heading">
      <h2 id="evidence-heading">{context.item}</h2>
      <Field label="Capture mode">{attributes => <select {...attributes} value={kind}
        onChange={event => { setKind(event.currentTarget.value as EvidenceKind); setEvidence(null); setError('') }}>
        <option value="document">Document</option><option value="ocr">OCR image</option>
        <option value="voice">Voice</option><option value="video">Video</option>
      </select>}</Field>
      <EvidenceInput kind={kind} maxBytes={10485760} onFile={file => { setError(''); setEvidence({ kind, name: file.name }) }}
        onError={message => { setEvidence(null); setError(message) }} />
      {error && <Feedback state="error" title={error} />}
      {evidence && <Feedback state="confirmation" title="File selected locally">
        <bdi>{evidence.name}</bdi>
        {evidence.kind === 'ocr' && <p>OCR review is ready for a verified extraction service.</p>}
      </Feedback>}
    </section>

    <section className="zd-workspace-panel" aria-labelledby="conversation-heading">
      <h2 id="conversation-heading">Review conversation</h2>
      <div className="zd-message-log" role="log" aria-label="Local messages" aria-live="polite" data-native-scroll>
        {messages.length === 0 ? <p>No messages yet.</p>
          : messages.map((message, index) => <p key={index} dir="auto">{message}</p>)}
      </div>
      <ChatComposer onSend={message => setMessages(previous => [...previous, message])} />
    </section>

    <section className="zd-workspace-panel" aria-labelledby="timeline-heading">
      <h2 id="timeline-heading">Workflow timeline</h2>
      <Timeline events={[
        { id: 'draft', title: 'Draft created', description: context.roles[0], current: stage === 'Draft' },
        ...(stage !== 'Draft' ? [{ id: 'review', title: 'Review requested', description: context.roles[1], current: stage === 'In review' }] : []),
        ...(stage === 'Approved' ? [{ id: 'approve', title: 'Approved', description: context.roles[1], current: true }] : []),
      ]} />
    </section>
  </div>
}
