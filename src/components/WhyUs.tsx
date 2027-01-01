import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './WhyUs.css'

const reasons = [
  {
    stat: '2-in-1',
    statLabel: 'tracker',
    title: 'Ramadan + Autophagy',
    description:
      'Most apps do prayer times or fasting science. RamadanFastTrack does both — worship timing and cellular healing insight in one calm app.',
  },
  {
    stat: '16h+',
    statLabel: 'typical day fast',
    title: 'Built for Ramadan Hours',
    description:
      'A full day fast from Fajr to Maghrib is long enough for meaningful metabolic shifts. See when fat burning and autophagy may begin for you.',
  },
  {
    stat: '5',
    statLabel: 'daily prayers',
    title: 'Prayer-Aware Fasting',
    description:
      'Countdowns stay aligned with local prayer times so Suhoor, Maghrib, and worship never become a guessing game.',
  },
  {
    stat: '100%',
    statLabel: 'personalized',
    title: 'Your Body, Your Timeline',
    description:
      'Autophagy estimates adapt to your age, weight, and activity — so guidance feels relevant, not generic.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="why-us section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">Why Us</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Why RamadanFastTrack?"
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            It feels like most apps force a choice between prayer times and
            fasting science. When you <em>open one calm tracker</em> before
            dawn, you keep both — and <em>feel present for every prayer</em>.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="why-grid" stagger={100}>
          {reasons.map((reason) => (
            <article key={reason.title} className="why-card scroll-reveal-item">
              <div className="why-stat">
                <strong>{reason.stat}</strong>
                <span>{reason.statLabel}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>

        <ScrollReveal className="why-cta" delay={200}>
          <a href="#download" className="btn btn-primary">
            Download Free App
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
