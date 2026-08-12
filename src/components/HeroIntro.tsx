import ScrollReveal from './ScrollReveal'
import './HeroIntro.css'

export default function HeroIntro() {
  return (
    <section className="hero-intro section-dark">
      <div className="container hero-intro-grid">
        <ScrollReveal as="article" className="intro-card" delay={0}>
          <p className="intro-bismillah" lang="ar" dir="rtl">
            بِسْمِ ٱللَّهِ
          </p>
          <h2>Ramadan fasting + autophagy, together</h2>
          <p>
            RamadanFastTrack is a Muslim fasting tracker built for Suhoor, Iftar,
            and prayer — with an autophagy tracker that shows when your body may
            enter deeper cellular cleanup during the day fast.
          </p>
          <p>
            Stay present in worship while understanding what your body is doing
            between Fajr and Maghrib — without turning Ramadan into a numbers
            game.
          </p>
        </ScrollReveal>

        <ScrollReveal as="article" className="intro-about" delay={120}>
          <p className="intro-salam" lang="ar" dir="rtl">
            السلام عليكم
          </p>
          <h2>
            About <span className="intro-accent">RamadanFastTrack</span>
          </h2>
          <p>
            One app for the sacred rhythm of Ramadan and the science of fasting.
            Location-aware prayer times, fasting countdowns, and a personalized
            autophagy timeline based on your profile.
          </p>
          <p>
            Built for Muslims who want structure for the month — and clearer
            insight into when healing phases may begin during each fast.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
