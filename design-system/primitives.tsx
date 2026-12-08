'use client'

import { useEffect, useId, useRef, type FormEvent, type ReactNode } from 'react'

export type Tone = 'neutral' | 'success' | 'error' | 'warning'
export function Status({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className="zd-status" data-tone={tone}>{children}</span>
}

export function Feedback({ state, title, children }: {
  state: 'loading' | 'empty' | 'error' | 'confirmation'
  title: string
  children?: ReactNode
}) {
  return <div className="zd-feedback" data-state={state} role={state === 'error' ? 'alert' : 'status'}
    aria-busy={state === 'loading' || undefined}>
    <strong>{title}</strong>
    {children && <div>{children}</div>}
  </div>
}

export function Field({ label, hint, children }: {
  label: string
  hint?: string
  children: (attributes: { id: string; 'aria-describedby'?: string }) => ReactNode
}) {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  return <div className="zd-field">
    <label htmlFor={id}>{label}</label>
    {children({ id, 'aria-describedby': hintId })}
    {hint && <small id={hintId}>{hint}</small>}
  </div>
}

export function DataTable({ caption, columns, rows }: {
  caption: string
  columns: string[]
  rows: { id: string; cells: ReactNode[] }[]
}) {
  return <div className="zd-table-viewport" aria-label={caption} role="region" tabIndex={0}>
    <table className="zd-table">
      <caption>{caption}</caption>
      <thead><tr>{columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr key={row.id}>{row.cells.map((cell, index) =>
        index === 0 ? <th scope="row" key={index}>{cell}</th> : <td key={index}>{cell}</td>,
      )}</tr>)}</tbody>
    </table>
  </div>
}

export function Timeline({ events }: {
  events: { id: string; title: string; description: string; current?: boolean }[]
}) {
  return <ol className="zd-timeline">{events.map(event =>
    <li key={event.id} aria-current={event.current ? 'step' : undefined}>
      <strong>{event.title}</strong><span>{event.description}</span>
    </li>,
  )}</ol>
}

export function ConfirmationDialog({ title, children, open, action, onCancel, onConfirm }: {
  title: string
  children: ReactNode
  open: boolean
  action: string
  onCancel: () => void
  onConfirm: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return <dialog ref={ref} className="zd-dialog" aria-labelledby={titleId} aria-describedby={descriptionId}
    onCancel={event => { event.preventDefault(); onCancel() }}>
    <h2 id={titleId}>{title}</h2>
    <p id={descriptionId}>{children}</p>
    <div className="zd-actions">
      <button type="button" className="zd-button zd-button-secondary" autoFocus onClick={onCancel}>Cancel</button>
      <button type="button" className="zd-button" onClick={onConfirm}>{action}</button>
    </div>
  </dialog>
}

export function ChatComposer({ onSend, pending = false }: {
  onSend: (message: string) => void
  pending?: boolean
}) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const message = String(new FormData(event.currentTarget).get('message') ?? '').trim()
    if (!message) return
    onSend(message)
    event.currentTarget.reset()
  }

  return <form className="zd-composer" onSubmit={submit} aria-busy={pending || undefined}>
    <Field label="Message">{attributes => <textarea {...attributes} name="message" dir="auto" required maxLength={2000} rows={3} />}</Field>
    <button type="submit" className="zd-button" disabled={pending}>Send message</button>
  </form>
}

export type EvidenceKind = 'document' | 'ocr' | 'voice' | 'video'
const evidenceOptions: Record<EvidenceKind, { label: string; accept: string; mime: RegExp; extension: RegExp }> = {
  document: { label: 'Document', accept: '.pdf,.txt,.docx', mime: /^(application\/(pdf|vnd\.openxmlformats-officedocument\.wordprocessingml\.document)|text\/plain)$/, extension: /\.(pdf|txt|docx)$/i },
  ocr: { label: 'Image for OCR', accept: 'image/png,image/jpeg,image/webp', mime: /^image\/(png|jpeg|webp)$/, extension: /\.(png|jpe?g|webp)$/i },
  voice: { label: 'Voice recording', accept: 'audio/*', mime: /^audio\//, extension: /\.(wav|mp3|m4a|ogg|webm|aac)$/i },
  video: { label: 'Video recording', accept: 'video/*', mime: /^video\//, extension: /\.(mp4|webm|mov)$/i },
}

export function EvidenceInput({ kind, maxBytes, onFile, onError }: {
  kind: EvidenceKind
  maxBytes: number
  onFile: (file: File) => void
  onError: (message: string) => void
}) {
  const options = evidenceOptions[kind]
  return <Field label={options.label} hint={`Maximum file size ${Math.floor(maxBytes / 1048576)} MB.`}>{attributes =>
    <input {...attributes} type="file" accept={options.accept}
      capture={kind === 'ocr' || kind === 'video' || kind === 'voice' ? 'environment' : undefined}
      onChange={event => {
        const file = event.currentTarget.files?.[0]
        if (!file) return
        event.currentTarget.value = ''
        if (!file.size || file.size > maxBytes) return onError('Choose a non-empty file within the size limit.')
        if (!(file.type ? options.mime.test(file.type) : options.extension.test(file.name))) {
          return onError('Choose a supported file type for this capture mode.')
        }
        onFile(file)
      }} />
  }</Field>
}
