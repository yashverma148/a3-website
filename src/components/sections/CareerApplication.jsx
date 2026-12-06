import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { careerApplicationCopy, careerRoles } from '../../data/careers.js'
import { contact } from '../../data/contact.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import { supabase } from '../../lib/supabase.js'

const initialForm = (role) => ({
  role,
  name: '',
  email: '',
  phone: '',
  experience: '',
  portfolio: '',
  introduction: '',
  website: '',
})

export default function CareerApplication() {
  const location = useLocation()
  const requestedRole = new URLSearchParams(location.search).get('role')
  const validRole = careerRoles.some((role) => role.title === requestedRole)
  const [form, setForm] = useState(() => initialForm(validRole ? requestedRole : careerApplicationCopy.defaultRole))
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submissionError, setSubmissionError] = useState('')

  useEffect(() => {
    const role = careerRoles.find((item) => item.title === requestedRole)?.title
    if (role) setForm((current) => ({ ...current, role }))
  }, [requestedRole])

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setSubmitted(false)
    setSubmissionError('')
  }

  const submit = async (event) => {
    event.preventDefault()
    setSubmitted(false)
    setSubmissionError('')
    if (form.website.trim()) {
      setSubmissionError('This application could not be accepted. Please try again.')
      return
    }

    const body = [
      `${careerApplicationCopy.mailFields.role}: ${form.role}`,
      `${careerApplicationCopy.mailFields.name}: ${form.name}`,
      `${careerApplicationCopy.mailFields.email}: ${form.email}`,
      `${careerApplicationCopy.mailFields.phone}: ${form.phone}`,
      `${careerApplicationCopy.mailFields.experience}: ${form.experience}`,
      `${careerApplicationCopy.mailFields.portfolio}: ${form.portfolio}`,
      `${careerApplicationCopy.mailFields.introduction}: ${form.introduction}`,
    ].join('\n')
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(`${careerApplicationCopy.mailSubjectPrefix}: ${form.role}`)}&body=${encodeURIComponent(body)}`
    window.open(href, '_blank', 'noopener,noreferrer')

    if (!supabase) {
      setSubmissionError('Application storage is not configured, so this was not saved to the admin inbox. Send the opened email draft to apply.')
      return
    }

    setSubmitting(true)
    try {
      const { error } = await supabase.from('inquiries').insert({
        inquiry_type: 'career',
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        service: form.role,
        subject: `${careerApplicationCopy.mailSubjectPrefix}: ${form.role}`,
        message: form.introduction.trim(),
        experience: form.experience.trim(),
        portfolio: form.portfolio.trim(),
      })
      if (error) {
        setSubmissionError('Your application could not be saved to the admin inbox. Please send the opened email draft.')
        return
      }
      setSubmitted(true)
    } catch {
      setSubmissionError('A network error prevented saving this application. Please send the opened email draft.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="sec alt" id="application-form-section">
      <div className="wrap career-application-grid">
        <div>
          <SectionHead label={careerApplicationCopy.formLabel} title={careerApplicationCopy.formTitle} />
          <p className="career-applying">
            {careerApplicationCopy.applyingForLabel} <strong>{form.role}</strong>
          </p>
        </div>
        <Reveal className="career-application-card">
          <form onSubmit={submit}>
            <div className="career-form-grid">
              <label>
                {careerApplicationCopy.fields.role}
                <select name="role" required value={form.role} onChange={set('role')}>
                  {careerRoles.map((role) => <option key={role.title} value={role.title}>{role.title}</option>)}
                </select>
              </label>
              <label>
                {careerApplicationCopy.fields.name}
                <input name="name" required autoComplete="name" value={form.name} onChange={set('name')} />
              </label>
              <label>
                {careerApplicationCopy.fields.email}
                <input name="email" required type="email" autoComplete="email" value={form.email} onChange={set('email')} />
              </label>
              <label>
                {careerApplicationCopy.fields.phone}
                <input name="phone" required type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} />
              </label>
              <label>
                {careerApplicationCopy.fields.experience}
                <input name="experience" value={form.experience} onChange={set('experience')} />
              </label>
              <label>
                {careerApplicationCopy.fields.portfolio}
                <input name="portfolio" type="url" value={form.portfolio} onChange={set('portfolio')} />
              </label>
              <label className="career-form-wide">
                {careerApplicationCopy.fields.introduction}
                <textarea name="introduction" required rows="5" value={form.introduction} onChange={set('introduction')} />
              </label>
              <label className="inquiry-honeypot" aria-hidden="true">
                Leave this field empty
                <input name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={set('website')} />
              </label>
            </div>
            <button className="btn" type="submit" disabled={submitting}>
              <span className="g"><i /><i /><i /></span>
              <b>{submitting ? 'Saving application…' : careerApplicationCopy.submitButton}</b>
            </button>
            {submissionError && <p className="admin-error" role="alert">{submissionError}</p>}
            {submitted && <p className="admin-success" role="status">Your application has been saved securely for the team.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
