import { useState } from 'react'
import { profile } from '../data'
import { ExternalLink, Icon, SectionHeading } from './ui'

const messages = {
  sent: 'Thanks! Your message has been sent.',
  error: 'Something went wrong. Please email me directly instead.',
}

const Contact = () => {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.target
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, access_key: '56636066-b90a-4afd-9c90-74d246f8f3da' }),
      })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div>
          <SectionHeading eyebrow="Contact" title="Let’s work on something great" />
          <div className="pitch" data-reveal>
            <p>
              I’m open to <strong>SDE, Full Stack (MERN), Frontend and Backend roles</strong>, and happy to learn the
              technologies a role needs. If you have one in mind, I’d love to hear about it.
            </p>
            <p>
              I’m currently available for <strong>freelance projects and collaborations</strong>. Whether you need a
              complete web presence, an immersive experience, or technical expertise for your team, I’m here to help turn
              your vision into reality.
            </p>
            <p>
              From early-stage startups to established enterprises, I partner with clients who value quality, creativity,
              and attention to detail.
            </p>
          </div>
          <ul className="contact-links" data-reveal>
            <li><a className="icon-btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} title={profile.email}><Icon name="mail" /></a></li>
            <li><a className="icon-btn" href={`tel:${profile.phone.replace(/\s/g, '')}`} aria-label={`Call ${profile.phone}`} title={profile.phone}><Icon name="phone" /></a></li>
            <li><ExternalLink className="icon-btn" href={profile.github} aria-label="GitHub" title="GitHub"><Icon name="github" /></ExternalLink></li>
            <li><ExternalLink className="icon-btn" href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></ExternalLink></li>
          </ul>
        </div>

        <form className="card form" onSubmit={onSubmit} data-reveal>
          <label>Name<input type="text" name="name" autoComplete="name" required /></label>
          <label>Email<input type="email" name="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows="5" required data-lenis-prevent /></label>
          <button className="btn" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          <p className={`form-status ${status}`} role="status">{messages[status]}</p>
        </form>
      </div>
    </section>
  )
}

export default Contact
