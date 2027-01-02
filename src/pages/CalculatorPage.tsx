import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { pageMeta } from '../data/pageMeta'
import { toolPageSchema } from '../data/schema'
import './CalculatorPage.css'

type ActivityLevel = 'light' | 'moderate' | 'active'
type FastingExperience = 'beginner' | 'intermediate' | 'experienced'

function parseMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':')
  const h = Number(hStr)
  const m = Number(mStr)
  if (Number.isNaN(h) || Number.isNaN(m)) return 0
  return h * 60 + m
}

function formatDuration(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return `${h}h ${String(m).padStart(2, '0')}m`
}

function formatClock(totalMinutesFromMidnight: number): string {
  const normalized = ((totalMinutesFromMidnight % 1440) + 1440) % 1440
  const h24 = Math.floor(normalized / 60)
  const m = normalized % 60
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

export default function CalculatorPage() {
  const [suhoorEnd, setSuhoorEnd] = useState('05:15')
  const [maghribTime, setMaghribTime] = useState('18:30')
  const [activity, setActivity] = useState<ActivityLevel>('moderate')
  const [experience, setExperience] = useState<FastingExperience>('intermediate')

  const result = useMemo(() => {
    const startMin = parseMinutes(suhoorEnd)
    let endMin = parseMinutes(maghribTime)
    if (endMin <= startMin) {
      endMin += 1440
    }
    const durationMin = Math.max(60, endMin - startMin)
    const durationHours = durationMin / 60

    // Educational shift estimates aligned with DayTimeline (12-16h fat burn, ~14-18h+ autophagy).
    let autophagyShiftHours = 16
    if (activity === 'active') autophagyShiftHours -= 1
    if (activity === 'light') autophagyShiftHours += 0.5
    if (experience === 'experienced') autophagyShiftHours -= 0.5
    if (experience === 'beginner') autophagyShiftHours += 0.5

    const fatBurnHours = Math.max(10, autophagyShiftHours - 4)
    const fatBurnClock = formatClock(startMin + Math.round(fatBurnHours * 60))
    const autophagyClock = formatClock(startMin + Math.round(autophagyShiftHours * 60))

    const reachesFatBurn = durationHours >= fatBurnHours
    const reachesAutophagy = durationHours >= autophagyShiftHours
    const overlapMinutes = Math.max(0, Math.round((durationHours - autophagyShiftHours) * 60))

    return {
      durationText: formatDuration(durationMin),
      durationHours: durationHours.toFixed(1),
      fatBurnHours: fatBurnHours.toFixed(1),
      fatBurnClock,
      autophagyShiftHours: autophagyShiftHours.toFixed(1),
      autophagyClock,
      reachesFatBurn,
      reachesAutophagy,
      overlapText: formatDuration(overlapMinutes),
    }
  }, [suhoorEnd, maghribTime, activity, experience])

  return (
    <>
      <PageMeta
        title={pageMeta.calculator.title}
        description={pageMeta.calculator.description}
        path={pageMeta.calculator.path}
        jsonLd={toolPageSchema({
          path: pageMeta.calculator.path,
          name: 'Ramadan Fasting & Autophagy Calculator',
          description: pageMeta.calculator.description,
        })}
      />
      <Header />
      <main className="calc-page">
        <section className="calc-hero">
          <div className="container">
            <span className="section-label">Free Fasting Tool</span>
            <h1>Ramadan Fasting &amp; Autophagy Window Calculator</h1>
            <p className="calc-hero-lead">
              Ever stare at the afternoon clock wondering if your fast has reached
              deeper cellular cleanup yet? Enter your local Suhoor cutoff and
              Maghrib time below to <em>preview your fasting stages</em> before
              Fajr arrives.
            </p>
          </div>
        </section>

        <section className="container calc-grid">
          <div className="calc-card">
            <h2>Your daily Ramadan window</h2>
            <p className="calc-card-sub">
              Use your local mosque timetable for Fajr and Maghrib. No account
              or signup needed.
            </p>

            <div className="calc-fields">
              <div className="calc-field">
                <label htmlFor="calc-suhoor">Suhoor ends / Fajr starts</label>
                <input
                  id="calc-suhoor"
                  type="time"
                  value={suhoorEnd}
                  onChange={(e) => setSuhoorEnd(e.target.value)}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="calc-maghrib">Iftar / Maghrib time</label>
                <input
                  id="calc-maghrib"
                  type="time"
                  value={maghribTime}
                  onChange={(e) => setMaghribTime(e.target.value)}
                />
              </div>

              <div className="calc-field">
                <label htmlFor="calc-activity">Daily activity level</label>
                <select
                  id="calc-activity"
                  value={activity}
                  onChange={(e) => setActivity(e.target.value as ActivityLevel)}
                >
                  <option value="light">Light (desk work, minimal walking)</option>
                  <option value="moderate">Moderate (daily errands, light walks)</option>
                  <option value="active">Active (on your feet or light training)</option>
                </select>
              </div>

              <div className="calc-field">
                <label htmlFor="calc-experience">Fasting experience</label>
                <select
                  id="calc-experience"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value as FastingExperience)}
                >
                  <option value="beginner">First Ramadan / restarting</option>
                  <option value="intermediate">Fasted prior Ramadans</option>
                  <option value="experienced">Regular Ramadan + Sunnah faster</option>
                </select>
              </div>
            </div>
          </div>

          <div className="calc-card calc-results" aria-live="polite">
            <span className="section-label">Estimated Stages</span>
            <h2>Total fast: {result.durationText}</h2>

            <div className="calc-metrics">
              <div className="calc-metric">
                <span className="calc-metric-label">Fat-burning shift</span>
                <strong>~{result.fatBurnHours}h</strong>
                <span>Around {result.fatBurnClock}</span>
              </div>

              <div className="calc-metric">
                <span className="calc-metric-label">Autophagy onset (est.)</span>
                <strong>~{result.autophagyShiftHours}h</strong>
                <span>Around {result.autophagyClock}</span>
              </div>

              <div className="calc-metric">
                <span className="calc-metric-label">Estimated cleanup window</span>
                <strong>
                  {result.reachesAutophagy ? result.overlapText : 'Before threshold'}
                </strong>
                <span>
                  {result.reachesAutophagy
                    ? 'Likely active before Maghrib'
                    : result.reachesFatBurn
                      ? 'Fat burning active; shorter daylight window'
                      : 'Short fast — focus on worship & steady hydration'}
                </span>
              </div>
            </div>

            <div className="calc-disclaimer" role="note">
              <strong>Educational estimate — not medical advice:</strong>{' '}
              Actual metabolic and autophagy timing varies by age, sleep,
              hydration, and your Suhoor meal. Talk to your doctor before
              fasting if you have diabetes, another medical condition, are
              pregnant or nursing, or are under 18. When mosque timings differ
              from an app, always follow your local mosque.
            </div>
          </div>
        </section>

        <section className="container calc-next">
          <div className="calc-next-box">
            <div>
              <h2>Want Suhoor alerts and your personal timeline on your phone?</h2>
              <p>
                Stop checking two apps before dawn. <em>Keep every Fajr reminder,
                Maghrib countdown, and autophagy estimate</em> inside
                RamadanFastTrack — free on iOS and Android.
              </p>
              <p className="calc-links">
                <Link to="/ramadan-2027-calendar">2027 Ramadan &amp; White Days calendar</Link>
                {' · '}
                <Link to="/blog/autophagy-explained">How autophagy works in Ramadan</Link>
                {' · '}
                <Link to="/blog/suhoor-that-sustains">What to eat at Suhoor</Link>
                {' · '}
                <Link to="/blog/hydration-between-maghrib-and-suhoor">Evening hydration guide</Link>
              </p>
            </div>
            <StoreBadges />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
