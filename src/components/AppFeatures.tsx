import type { ReactNode } from 'react'
import ScrollReveal, { ScrollRevealGroup, ScrollRevealText } from './ScrollReveal'
import './AppFeatures.css'

const features: { icon: ReactNode; title: string; description: string }[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
    title: 'Ramadan Fasting Tracker',
    description:
      'Track every fast from Suhoor to Iftar with location-based times, streaks, and calm daily check-ins.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v18M8 7c2-2 8-2 8 0s-6 2-8 0M8 17c2 2 8 2 8 0s-6-2-8 0" />
      </svg>
    ),
    title: 'Autophagy Tracker',
    description:
      'See estimated windows for fat burning and autophagy during your fast — personalized to your age, weight, and activity.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3a7 7 0 0 0 7 7 7 7 0 1 1-7-7z" />
      </svg>
    ),
    title: 'Prayer Times',
    description:
      'Daily Fajr to Isha with next-prayer highlights so worship and fasting stay aligned.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    title: 'Suhoor & Iftar Countdown',
    description:
      'Precise countdowns and gentle reminders so you never miss the start or end of the fast.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    title: 'Autophagy Timeline',
    description:
      'A clear visual of glucose burn, ketosis, and autophagy phases as your Ramadan fast progresses.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      </svg>
    ),
    title: 'Hydration Guidance',
    description:
      'Tips for drinking enough between Maghrib and Fajr to support recovery and the next day’s fast.',
  },
]

export default function AppFeatures() {
  return (
    <section id="features" className="app-features section-dark">
      <div className="container">
        <ScrollReveal className="section-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">App Features</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Fasting for Faith. Tracking for Clarity."
          className="section-title section-title--light section-header-title"
        />
        <ScrollReveal className="section-header" delay={100}>
          <p className="section-subtitle section-subtitle--light">
            Ramadan tools for worship timing — plus science-backed autophagy
            insight during every fast.
          </p>
        </ScrollReveal>

        <ScrollRevealGroup className="features-grid" stagger={90}>
          {features.map((feature) => (
            <article key={feature.title} className="feature-card scroll-reveal-item">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </ScrollRevealGroup>
      </div>
    </section>
  )
}
