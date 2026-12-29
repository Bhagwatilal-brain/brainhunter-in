import { useState } from 'react'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const WEB3FORMS_KEY = '242a5f9e-ac73-4b79-b094-fa030011c0c4'
const INITIAL = { first: '', last: '', phone: '', email: '', company: '', req: '' }

export default function EnquiryForm({ subject = 'Website Enquiry', buttonClass = 'btn btn-primary' }) {
  const [f, setF] = useState(INITIAL)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')
  const set = k => e => {
    setF({ ...f, [k]: e.target.value })
    if (status !== 'idle') setStatus('idle')
  }

  const submit = async e => {
    e.preventDefault()
    const x = {}
    if (!/^[+\d\s-]{7,15}$/.test(f.phone)) x.phone = 'Enter a valid phone number'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Enter a valid email'
    if (!f.company.trim()) x.company = 'Company is required'
    setErr(x)
    if (Object.keys(x).length) return

    setStatus('sending')
    setFeedback('')
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'Brainhunter Website',
          name: `${f.first} ${f.last}`.trim() || f.company.trim(),
          first_name: f.first.trim(),
          last_name: f.last.trim(),
          phone: f.phone.trim(),
          email: f.email.trim(),
          company: f.company.trim(),
          message: f.req.trim() || `Enquiry from ${f.company.trim()}`,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setStatus('success')
        setFeedback('Thank you! Your message has been sent successfully.')
        setF(INITIAL)
      } else {
        setStatus('error')
        setFeedback(data.message || 'Unable to send message. Please try again.')
      }
    } catch {
      setStatus('error')
      setFeedback('Network error. Please check your connection and try again.')
    }
  }

  return (
    <form className="form" action={WEB3FORMS_URL} method="POST" onSubmit={submit} noValidate>
      <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
      <label>First Name<input name="first_name" value={f.first} onChange={set('first')} placeholder="First Name" /></label>
      <label>Last Name<input name="last_name" value={f.last} onChange={set('last')} placeholder="Last Name" /></label>
      <label><span>Phone <i>*</i></span><input name="phone" value={f.phone} onChange={set('phone')} placeholder="Phone Number" />{err.phone && <em className="err">{err.phone}</em>}</label>
      <label><span>Email <i>*</i></span><input name="email" type="email" value={f.email} onChange={set('email')} placeholder="Email Address" />{err.email && <em className="err">{err.email}</em>}</label>
      <label className="full"><span>Company <i>*</i></span><input name="company" value={f.company} onChange={set('company')} placeholder="Enter Company Name" />{err.company && <em className="err">{err.company}</em>}</label>
      <label className="full">Requirements<textarea name="message" value={f.req} onChange={set('req')} rows="4" placeholder="Enter Your Requirements" /></label>
      <button type="submit" className={buttonClass} disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent ✓' : 'Submit'}
      </button>
      {feedback && <p className={`full form-status ${status}`}>{feedback}</p>}
    </form>
  )
}
