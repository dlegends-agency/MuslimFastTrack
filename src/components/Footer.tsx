import { openCookieSettings } from './CookieBanner'
import { Link } from 'react-router-dom'
import './Footer.css'

const FACEBOOK_URL = 'https://www.facebook.com/ramadanfasttrack'

const footerLinks = {
  app: [
    { label: 'Fasting Tracker', href: '/#features' },
    { label: 'Autophagy Timeline', href: '/#day-guide' },
    { label: 'Autophagy Calculator', to: '/autophagy-calculator' },
    { label: 'Download App', href: '/#download' },
  ],
  explore: [
    { label: '2027 Ramadan Calendar', to: '/ramadan-2027-calendar' },
    { label: 'Why Us', href: '/#why-us' },
    { label: 'FAQ', href: '/#faq' },
    { label: 'Blog', to: '/blog' },
  ],
  support: [
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ],
}

type FooterLinkItem = { label: string; href?: string; to?: string }

function FooterLink({ link }: { link: FooterLinkItem }) {
  if (link.to) {
    return <Link to={link.to}>{link.label}</Link>
  }
  return <a href={link.href}>{link.label}</a>
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline" lang="ar" dir="rtl">رمضان كريم</p>
        <p className="footer-tagline footer-tagline--sub">
          Ramadan fasting tracker with autophagy insight — faith first, science clear.
        </p>

        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <img src="/logo.png" alt="RamadanFastTrack" />
            </Link>
          </div>

          <div className="footer-links">
            <div>
              <h4>Get App</h4>
              <ul>
                {footerLinks.app.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                {footerLinks.explore.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Support</h4>
              <ul>
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <FooterLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <a
              href={FACEBOOK_URL}
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RamadanFastTrack on Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
              </svg>
            </a>
          </div>
          <p>
            <button type="button" className="footer-cookie-settings" onClick={openCookieSettings}>
              Cookie settings
            </button>
          </p>
          <p>
            &copy; {new Date().getFullYear()} Digital Legends · RamadanFastTrack.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
