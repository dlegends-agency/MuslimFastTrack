import ScrollReveal from './ScrollReveal'
import StoreBadges from './StoreBadges'
import './DownloadCTA.css'

export default function DownloadCTA() {
  return (
    <section id="download" className="download-cta section-dark">
      <div className="container download-cta-inner">
        <ScrollReveal className="download-cta-content">
          <p className="download-arabic" lang="ar" dir="rtl">تقبّل الله صيامكم</p>
          <span className="section-label">Start tracking today</span>
          <h2 className="section-title">
            Stop guessing the clock. <em>Start your next fast prepared.</em>
          </h2>
          <p className="section-subtitle">
            Picture the quiet kitchen light before Fajr, the gentle chime before
            Maghrib, and a clear timeline showing when fat burning and autophagy
            begin. Worship stays first. Tap below and{' '}
            <em>make this Ramadan your steadiest yet</em>.
          </p>
          <StoreBadges />
        </ScrollReveal>

        <ScrollReveal className="download-cta-phones" delay={150}>
          <img
            src="/images/download-devices.png"
            alt="RamadanFastTrack on phone and tablet showing fasting tracker and autophagy timeline"
            className="download-cta-image"
          />
        </ScrollReveal>
      </div>
    </section>
  )
}
