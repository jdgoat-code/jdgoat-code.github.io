import { useState } from 'react'
import { links } from '../data/siteData.js'

// status can be: 'idle' | 'sending' | 'success' | 'error'
export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser's default full-page reload
    const form = event.currentTarget
    const data = new FormData(form)

    // Honeypot: real people never see this field, bots fill it in.
    if (data.get('company')) return

    // No form service connected yet: fall back to the visitor's email app.
    if (!links.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`)
      const body = encodeURIComponent(`${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(links.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('Request failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3 className="form__title">Send me a message</h3>

      <label className="form__field">
        <span>Name</span>
        <input type="text" name="name" required autoComplete="name" />
      </label>

      <label className="form__field">
        <span>Email</span>
        <input type="email" name="email" required autoComplete="email" />
      </label>

      <label className="form__field">
        <span>Message</span>
        <textarea name="message" rows="5" required />
      </label>

      {/* honeypot field, hidden from people */}
      <input type="text" name="company" tabIndex="-1" autoComplete="off" className="form__trap" aria-hidden="true" />

      <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>

      <p className="form__status" role="status" aria-live="polite">
        {status === 'success' && 'Thanks! Your message was sent.'}
        {status === 'error' && 'Something went wrong. Please try again or email me directly.'}
      </p>
    </form>
  )
}
