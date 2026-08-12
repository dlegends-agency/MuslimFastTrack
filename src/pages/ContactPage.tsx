import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import { pageMeta } from '../data/pageMeta'
import { contactSchema } from '../data/schema'
import { CONTACT_EMAIL, FACEBOOK_URL } from '../data/site'
import './ContactPage.css'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()

    const composed = [
      'Hello RamadanFastTrack team,',
      '',
      message,
      '',
      `— ${name}`,
      `(${email})`,
    ].join('\n')

    try {
      await navigator.clipboard.writeText(composed)
    } catch {
      // Clipboard may be unavailable; Facebook still opens for manual messaging.
    }

    window.open(FACEBOOK_URL, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
    form.reset()
  }

  return (
    <>
      <PageMeta
        title={pageMeta.contact.title}
        description={pageMeta.contact.description}
        path={pageMeta.contact.path}
        jsonLd={contactSchema()}
      />
      <Header />
      <div className="contact-page">
        <section className="contact-hero">
          <div className="container">
            <h1>Contact Us</h1>
            <p>
              Questions about RamadanFastTrack, fasting guidance in the app, or
              partnership ideas? We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        <section className="container contact-body">
          <div className="contact-channel">
            <h2>Reach us on Facebook</h2>
            <p>
              Message our official page for the fastest reply. We share updates,
              tips, and support there throughout Ramadan and beyond.
            </p>
            <a
              href={FACEBOOK_URL}
              className="contact-facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-facebook-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
                </svg>
              </span>
              <span className="contact-facebook-text">
                <strong>Ramadan Fast Track</strong>
                <span>facebook.com/ramadanfasttrack</span>
              </span>
            </a>
            <p>
              For privacy, data deletion, or legal requests, email{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> (Digital
              Legends). You can also read our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link> or{' '}
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send a message</h2>
            <p>
              Write your note below. We&apos;ll copy it and open our Facebook page
              so you can paste it in a message to the team.
            </p>

            <div className="contact-field">
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" type="text" required autoComplete="name" />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" required autoComplete="email" />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" required />
            </div>

            {submitted && (
              <p className="contact-success">
                Message copied. Our{' '}
                <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                  Facebook page
                </a>{' '}
                should be open — paste and send when you&apos;re ready.
              </p>
            )}

            <button type="submit" className="contact-submit">
              Continue to Facebook
            </button>
          </form>
        </section>
      </div>
      <Footer />
    </>
  )
}
