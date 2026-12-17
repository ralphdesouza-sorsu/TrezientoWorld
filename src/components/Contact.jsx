import { useState } from 'react'
import { Copy } from 'lucide-react'
import { profile } from '../data'
import { Section, Socials } from './ui'

export default function Contact() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState('')
  const [sending, setSending] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.emails.join(', ')); setCopied('Emails copied') }
    catch { setCopied('Could not copy. Select the address instead.') }
  }
  const send = async e => {
    e.preventDefault()
    const form = e.target, data = new FormData(form)
    if (!profile.formEndpoint) {
      if (!profile.emails.length) return setStatus('Message not sent. The contact email has not been set up yet.')
      window.location.href = `mailto:${profile.emails.join(',')}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`)}`
      return setStatus('Your email app should open. Press send there to finish.')
    }
    setSending(true); setStatus('Sending…')
    try {
      const res = await fetch(profile.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
      if (!res.ok) throw new Error()
      form.reset(); setStatus('Message sent. Thank you!')
    } catch { setStatus('Message not sent. Please try again or email me directly.') }
    setSending(false)
  }
  return (
    <Section id="contact" title="Slide In">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <p className="max-w-md text-lg">Got a project? Wanna collab? Or just vibe? Hit me up, don't be shy.</p>
          <div className="mt-6 grid gap-1 break-all font-semibold">
            {profile.emails.length
              ? profile.emails.map(email => <a key={email} href={`mailto:${email}`} className="hover:underline">{email}</a>)
              : <p>Email address coming soon</p>}
          </div>
          <button onClick={copy} disabled={!profile.emails.length} className="btn my-4 disabled:opacity-40"><Copy size={18} />Copy emails</button>
          <p role="status">{copied}</p>
          <Socials />
        </div>
        <form onSubmit={send} className="grid gap-4">
          {['name', 'email', 'subject'].map(n => <label key={n} className="capitalize">{n}
            <input name={n} type={n === 'email' ? 'email' : 'text'} required className="field" /></label>)}
          <label>Message<textarea name="message" rows="5" required className="field" /></label>
          <button disabled={sending} className="btn btn-solid justify-self-start">Send message</button>
          <p role="status">{status}</p>
        </form>
      </div>
    </Section>
  )
}
