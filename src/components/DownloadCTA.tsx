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
            Download the Ramadan fasting &amp; autophagy tracker.
          </h2>
          <p className="section-subtitle">
            Suhoor alerts, Iftar countdowns, prayer times, and a personalized
            autophagy timeline — in one calm Muslim fasting app.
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
