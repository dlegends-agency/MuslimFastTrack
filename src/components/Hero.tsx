import StoreBadges from './StoreBadges'
import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-media" aria-hidden="true">
        <img
          src="/images/ramadan-hero-bg.png"
          alt=""
          className="hero-bg-image"
        />
        <div className="hero-bg-shade" />
        <div className="hero-pattern" />
      </div>

      <div className="hero-atmosphere" aria-hidden="true">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
        <svg className="hero-crescent" viewBox="0 0 64 64" fill="none">
          <path
            d="M40 8c-12.5 2.8-21.5 14-21.5 27.2S27.5 59.6 40 62.4c-16.8-1.6-30-15.7-30-32.9S23.2 9.6 40 8z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="hero-content">
        <p className="hero-arabic" lang="ar" dir="rtl">
          رمضان مبارك
        </p>
        <div className="hero-ornament" aria-hidden="true">
          <span />
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2zm0 12l.8 2.4L16 17l-3.2.9L12 20l-.8-2.1L8 17l3.2-.6L12 14z" />
          </svg>
          <span />
        </div>
        <h1 className="hero-title">
          Never miss Suhoor. See when Ramadan healing begins.
        </h1>
        <p className="hero-subtitle">
          Waking past Fajr with a dry throat and crashing at 3pm drains your
          worship. Here is the quiet relief: <em>picture a calmer Ramadan</em>{' '}
          as you <em>track Suhoor, Maghrib, and autophagy hours</em> in one
          place. Faith first. Science clear.
        </p>
        <div className="hero-actions">
          <StoreBadges />
        </div>
      </div>

      <div className="hero-phones-clip">
        <img
          src="/images/hero-phones.png"
          alt="RamadanFastTrack app screens showing home, autophagy calculator, and Ramadan countdown"
          className="hero-phones-image"
        />
      </div>
    </section>
  )
}
