import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { contact } from '../data/contact'

export default function ContactForm() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    if (!contact.email) {
      setNotice('The portfolio owner’s email address has not been configured yet. Please use the social links instead.')
      return
    }

    const values = new FormData(form)
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.get('name')}`)
    const body = encodeURIComponent(
      `Name: ${values.get('name')}\nEmail: ${values.get('email')}\n\n${values.get('message')}`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setNotice('Your email app should open with this message. This website does not send or store messages.')
    form.reset()
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
        </label>
      </div>
      <label>
        Your message
        <textarea name="message" rows="5" placeholder="Tell me a little about what you have in mind..." required minLength={10} maxLength={4000} />
      </label>
      <div className="form-bottom">
        <button className="button button-gold" type="submit">Prepare message <ArrowUpRight size={16} aria-hidden="true" /></button>
        <span>{contact.formNote}</span>
      </div>
      <p className="form-notice" role="status" aria-live="polite">{notice}</p>
    </form>
  )
}
