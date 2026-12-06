import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { contact, contactFormCopy, serviceInterestOptions } from '../../data/contact.js'
import Reveal from '../ui/Reveal.jsx'
import { supabase } from '../../lib/supabase.js'

const initialForm = (service = '') => ({
  name: '',
  email: '',
  phone: '',
  service,
  subject: '',
  description: '',
  website: '',
})

export default function ContactForm() {
  const location = useLocation()
  const requestedService = new URLSearchParams(location.search).get('service') || ''
  const initialService = serviceInterestOptions.includes(requestedService) ? requestedService : ''
  const [form, setForm] = useState(() => initialForm(initialService))
  const [result, setResult] = useState(null)
  const [submissionError, setSubmissionError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const service = serviceInterestOptions.includes(requestedService) ? requestedService : ''
    setForm((current) => ({ ...current, service }))
    setResult(null)
    setSubmissionError('')
  }, [requestedService])

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setResult(null)
    setSubmissionError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setResult(null)
    setSubmissionError('')
    if (form.website.trim()) {
      setSubmissionError('This inquiry could not be accepted. Please try again.')
      return
    }

    const body = [
      `${contactFormCopy.mailFields.name}: ${form.name}`,
      `${contactFormCopy.mailFields.email}: ${form.email}`,
      `${contactFormCopy.mailFields.phone}: ${form.phone}`,
      `${contactFormCopy.mailFields.service}: ${form.service}`,
      `${contactFormCopy.mailFields.subject}: ${form.subject}`,
      `${contactFormCopy.mailFields.description}: ${form.description}`,
    ].join('\n')
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(body)}`
    window.open(mailto, '_blank', 'noopener,noreferrer')

    if (!supabase) {
      setSubmissionError('Inquiry storage is not configured, so this was not saved to the admin inbox. Send the opened email draft or use WhatsApp.')
      setResult({ mailto, whatsapp, saved: false })
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase.from('inquiries').insert({
        inquiry_type: 'contact',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.service,
        subject: form.subject.trim(),
        message: form.description.trim(),
      })
      if (error) {
        setSubmissionError('Your inquiry could not be saved to the admin inbox. Please send the opened email draft or use WhatsApp.')
        setResult({ mailto, whatsapp, saved: false })
        return
      }
      setResult({ mailto, whatsapp, saved: true })
    } catch {
      setSubmissionError('A network error prevented saving this inquiry. Please send the opened email draft or use WhatsApp.')
      setResult({ mailto, whatsapp, saved: false })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Reveal className="contact-form-panel">
      <h2>{contactFormCopy.title}</h2>
      <p>{contactFormCopy.description}</p>
      <form className="contact-inquiry-form" onSubmit={submit}>
        <div className="contact-form-fields">
          <label>
            {contactFormCopy.fields.name}
            <input name="name" required autoComplete="name" value={form.name} onChange={set('name')} />
          </label>
          <label>
            {contactFormCopy.fields.email}
            <input name="email" required type="email" autoComplete="email" value={form.email} onChange={set('email')} />
          </label>
          <label>
            {contactFormCopy.fields.phone}
            <input name="phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
          </label>
          <label>
            {contactFormCopy.fields.service}
            <select name="service" required value={form.service} onChange={set('service')}>
              <option value="" disabled />
              {serviceInterestOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label className="contact-form-wide">
            {contactFormCopy.fields.subject}
            <input name="subject" required value={form.subject} onChange={set('subject')} />
          </label>
          <label className="contact-form-wide">
            {contactFormCopy.fields.description}
            <textarea name="description" required rows="3" value={form.description} onChange={set('description')} />
          </label>
          <label className="inquiry-honeypot" aria-hidden="true">
            Leave this field empty
            <input name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={set('website')} />
          </label>
        </div>
        <button className="btn" type="submit" disabled={submitting}>
          <span className="g"><i /><i /><i /></span>
          <b>{submitting ? 'Saving inquiry…' : contactFormCopy.submitButton}</b>
        </button>
      </form>
      {submissionError && <p className="admin-error" role="alert">{submissionError}</p>}
      {result && (
        <div className="form-confirmation" role="status">
          <p>{result.saved ? contactFormCopy.savedConfirmation : contactFormCopy.manualConfirmation}</p>
          <a className="btn" href={result.mailto}>
            <span className="g"><i /><i /><i /></span>
            <b>{contactFormCopy.emailButton}</b>
          </a>
          <a className="btn" href={result.whatsapp} target="_blank" rel="noopener noreferrer">
            <span className="g"><i /><i /><i /></span>
            <b>{contactFormCopy.whatsappButton}</b>
          </a>
        </div>
      )}
    </Reveal>
  )
}
