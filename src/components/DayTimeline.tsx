import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { Link } from 'react-router-dom'
import ScrollReveal, { ScrollRevealText } from './ScrollReveal'
import './DayTimeline.css'

const STAGE_DURATION = 5000

type Stage = {
  id: string
  label: string
  time: string
  progress: number
  color: string
  headline: string
  explanation: string
  tip: string
  icon: ReactNode
}

const stages: Stage[] = [
  {
    id: 'fast-begins',
    label: 'Fast Begins',
    time: '0 – 12 h',
    progress: 0,
    color: '#e5c37a',
    headline: 'From Suhoor into the day fast',
    explanation:
      'After Suhoor and Fajr, your body uses glucose and stored glycogen. RamadanFastTrack tracks your fasting window while you stay focused on prayer and daily life.',
    tip: 'Set a Suhoor reminder so the fast starts calm — not rushed.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v3M8 7h8M6 10h12v2a6 6 0 0 1-12 0v-2z" />
        <path d="M9 21h6" />
      </svg>
    ),
  },
  {
    id: 'fat-burn',
    label: 'Fat Burning',
    time: '12 – 16 h',
    progress: 33.33,
    color: '#1a8f98',
    headline: 'Your body shifts toward fat for fuel',
    explanation:
      'As glycogen runs lower, fat burning ramps up. During a typical Ramadan day fast, this phase often arrives before Maghrib — shown clearly on your autophagy timeline.',
    tip: 'Stay occupied with prayer, work, and dua. Hunger usually softens in this window.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 12a9 9 0 1 1-9-9" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    ),
  },
  {
    id: 'autophagy',
    label: 'Autophagy',
    time: '16 – 18 h+',
    progress: 66.66,
    color: '#c9a85a',
    headline: 'Cellular cleanup may become active',
    explanation:
      'Autophagy is your body’s cleanup process. The tracker estimates when it may begin for your profile — so you understand the healing side of your Ramadan fast, not just the clock.',
    tip: 'Times are personalized estimates, not medical advice. Worship remains the purpose.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3v18M8 7c2-2 8-2 8 0s-6 2-8 0M8 17c2 2 8 2 8 0s-6-2-8 0" />
      </svg>
    ),
  },
  {
    id: 'iftar',
    label: 'Iftar',
    time: 'Maghrib',
    progress: 100,
    color: '#00737c',
    headline: 'Break the fast with gratitude',
    explanation:
      'At Maghrib, open with dates and water, pray, then ease into a nourishing meal. Your fasting streak updates — and tomorrow’s Suhoor and autophagy window reset with intention.',
    tip: 'Enable Iftar alerts so Maghrib never sneaks up when you are busy.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 3a7 7 0 0 0 7 7 7 7 0 1 1-7-7z" />
        <path d="M5 19h14" />
      </svg>
    ),
  },
]

export default function DayTimeline() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [timerKey, setTimerKey] = useState(0)

  const stage = stages[current]

  const goToStage = useCallback((index: number) => {
    setCurrent(index)
    setTimerKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return

    const timer = setTimeout(() => {
      setCurrent((prev) => (prev + 1) % stages.length)
      setTimerKey((k) => k + 1)
    }, STAGE_DURATION)

    return () => clearTimeout(timer)
  }, [started, current, timerKey])

  return (
    <section
      ref={sectionRef}
      id="day-guide"
      className={`day-timeline${started ? ' day-timeline--started' : ''}`}
      aria-label="Ramadan Fasting and Autophagy Timeline"
    >
      <div className="container">
        <ScrollReveal className="timeline-header">
          <div className="ornament-divider" aria-hidden="true">
            <span />
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l1.2 3.6L17 7l-3.8 1.4L12 12l-1.2-3.6L7 7l3.8-1.4L12 2z" />
            </svg>
            <span />
          </div>
          <span className="section-label">Fasting &amp; Autophagy</span>
        </ScrollReveal>
        <ScrollRevealText
          text="Your Autophagy Timeline in Ramadan"
          className="timeline-title timeline-header-title"
        />
        <ScrollReveal className="timeline-header" delay={100}>
          <p className="timeline-subtitle">
            From Fajr to Maghrib — see fasting stages and when cellular healing may begin
          </p>
        </ScrollReveal>

        <ScrollReveal className="timeline-panel" delay={100}>
          <div className="timeline-bar-wrap">
            <div className="timeline-bar-track">
              <div
                className="timeline-bar-fill"
                style={{ width: `${stage.progress}%` }}
              />
              <div
                className="timeline-bar-thumb"
                style={{ left: `${stage.progress}%` }}
              />
              {stages.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`timeline-marker${i === current ? ' active' : ''}${i < current ? ' done' : ''}`}
                  style={{ left: `${s.progress}%` }}
                  onClick={() => goToStage(i)}
                  aria-label={`Go to ${s.label}`}
                />
              ))}
            </div>
          </div>

          <div className="timeline-stages">
            {stages.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`timeline-stage${i === current ? ' timeline-stage--active' : ''}${i < current ? ' timeline-stage--done' : ''}`}
                onClick={() => goToStage(i)}
                style={{ '--stage-color': s.color } as CSSProperties}
              >
                <div className="timeline-stage-icon">{s.icon}</div>
                <span className="timeline-stage-label">{s.label}</span>
                <span className="timeline-stage-time">{s.time}</span>
              </button>
            ))}
          </div>

          <div className="timeline-explainer" key={stage.id}>
            <div
              className="timeline-explainer-glow"
              style={{ background: stage.color }}
            />
            <div className="timeline-explainer-inner">
              <div
                className="timeline-explainer-icon"
                style={{ color: stage.color, background: `${stage.color}22` }}
              >
                {stage.icon}
              </div>
              <div className="timeline-explainer-body">
                <div className="timeline-explainer-meta">
                  <span className="timeline-explainer-badge">{stage.label}</span>
                  <span className="timeline-explainer-time">{stage.time}</span>
                </div>
                <h3 className="timeline-explainer-headline">{stage.headline}</h3>
                <p className="timeline-explainer-text">{stage.explanation}</p>
                <p className="timeline-explainer-tip">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  {stage.tip}
                </p>
              </div>
            </div>

            <div className="timeline-timer" key={timerKey}>
              <div className="timeline-timer-fill" />
            </div>
          </div>

          <p className="timeline-hint">
            Auto-advances every 5 seconds · Tap a stage to jump ·{' '}
            <Link to="/autophagy-calculator" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>
              Estimate your exact Suhoor-to-Maghrib window
            </Link>
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
