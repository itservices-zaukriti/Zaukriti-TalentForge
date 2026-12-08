'use client'

import { FormEvent, useState, useSyncExternalStore } from 'react'

type Props = { intent: 'demo' | 'pilot' | 'partnership' | 'contact' | 'career' }

const subscribe = () => () => {}
const browserSnapshot = () => true
const serverSnapshot = () => false

export default function InquiryForm({ intent }: Props) {
  const ready = useSyncExternalStore(subscribe, browserSnapshot, serverSnapshot)
  const [openedDraft, setOpenedDraft] = useState(false)
  const labels = {
    demo: 'Request a private conversation', pilot: 'Apply for pilot consideration',
    partnership: 'Start a partnership conversation', contact: 'Send an enquiry', career: 'Introduce yourself',
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Zaukriti.AI ${intent} enquiry — ${data.get('organisation') || data.get('name')}`)
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganisation: ${data.get('organisation')}\nAudience: ${data.get('audience')}\n\n${data.get('message')}`,
    )
    setOpenedDraft(true)
    window.location.href = `mailto:hello@zaukriti.ai?subject=${subject}&body=${body}`
  }

  if (!ready) {
    return <p className="inquiry-form"><a className="text-link" href="mailto:hello@zaukriti.ai">Email hello@zaukriti.ai</a></p>
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="field-row">
        <label>Full name<input name="name" autoComplete="name" maxLength={100} required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <div className="field-row">
        <label>Organisation<input name="organisation" autoComplete="organization" maxLength={120} /></label>
        <label>Your perspective<select name="audience" defaultValue="enterprise">
          <option value="enterprise">Enterprise</option><option value="institution">Institution</option>
          <option value="investor">Investor</option><option value="technology">Technology partner</option>
          <option value="individual">Individual / consumer</option>
        </select></label>
      </div>
      <p id="inquiry-guidance">Please leave out medical records, legal case details, payment information and other sensitive data.</p>
      <label>What would you like to explore?<textarea name="message" rows={5} maxLength={1200} aria-describedby="inquiry-guidance" required /></label>
      <label className="consent"><input type="checkbox" required /> I agree that Zaukriti.AI may use these details only to respond to this enquiry.</label>
      <button className="button button-primary" type="submit">{labels[intent]}</button>
      <p className="form-note">No form data is stored by this website. Submitting opens your email client so you can review the message before sending.</p>
      {openedDraft && <p className="form-status" role="status">Review and send the draft in your email app.</p>}
      <p className="form-note">You can also write directly to <a href="mailto:hello@zaukriti.ai">hello@zaukriti.ai</a>.</p>
    </form>
  )
}
