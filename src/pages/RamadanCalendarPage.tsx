import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import PageMeta from '../components/PageMeta'
import StoreBadges from '../components/StoreBadges'
import { pageMeta } from '../data/pageMeta'
import {
  KEY_ISLAMIC_DATES_2027,
  RAMADAN_START_OPTIONS,
  WHITE_DAYS_2027,
  buildRamadan2027Days,
  getProjectedSummary,
  ramadanCalendarFaqs,
  type StartOptionId,
} from '../data/ramadan2027'
import { ramadanCalendarSchema } from '../data/schema'
import './RamadanCalendarPage.css'

export default function RamadanCalendarPage() {
  const [startOption, setStartOption] = useState<StartOptionId>('feb-8')

  const selectedStart = useMemo(
    () =>
      RAMADAN_START_OPTIONS.find((opt) => opt.id === startOption) ??
      RAMADAN_START_OPTIONS[1],
    [startOption],
  )

  const summary = useMemo(
    () => getProjectedSummary(selectedStart.startIso),
    [selectedStart.startIso],
  )

  const days = useMemo(
    () => buildRamadan2027Days(selectedStart.startIso),
    [selectedStart.startIso],
  )

  return (
    <>
      <PageMeta
        title={pageMeta.ramadanCalendar.title}
        description={pageMeta.ramadanCalendar.description}
        path={pageMeta.ramadanCalendar.path}
        jsonLd={ramadanCalendarSchema()}
      />
      <Header />
      <main className="cal-page">
        <section className="cal-hero">
          <div className="container">
            <span className="section-label">1448–1449 AH · Moon-Sighting Ready</span>
            <h1>Ramadan 2027 Calendar &amp; Sunnah Fasting Dates</h1>
            <p className="cal-hero-answer">
              <strong>Quick answer:</strong> Ramadan 2027 (1448 AH) is projected
              to begin on <strong>Monday, February 8, 2027</strong> (first
              Taraweeh Sunday night, February 7) and end with Eid al-Fitr on{' '}
              <strong>Tuesday, March 9</strong> (29 days) or{' '}
              <strong>Wednesday, March 10, 2027</strong> (30 days), subject to
              local crescent moon sighting.
            </p>
            <p className="cal-hero-lead">
              It can feel like Ramadan always arrives faster than your household
              is ready — and by the time you catch your breath, the first ten
              nights are half gone. Picture Sunday evening, February 7: a warm
              hallway lamp, the kettle humming quietly before Fajr, and zero
              scrambling over what night it is. Here is the simpler way: before
              Taraweeh catches you off guard,{' '}
              <em>check your mosque&apos;s moon-sighting start date</em> below,
              preview all 30 days plus the 2027 White Days — including the one
              Dhul-Hijjah caveat most online calendars skip — and{' '}
              <em>prepare your next fast calmly</em>.
            </p>
          </div>
        </section>

        <section className="container cal-controls-wrap">
          <div className="cal-panel">
            <div className="cal-controls-head">
              <div>
                <span className="section-label">Interactive Mosque Shift</span>
                <h2>Match your local moon sighting</h2>
                <p className="cal-muted">
                  Astronomical calendars project Feb 8, 2027, while communities
                  following regional or naked-eye sightings may start one day
                  earlier or later. Tap your community&apos;s Day 1 to{' '}
                  <em>shift the entire 30-day schedule</em> immediately.
                </p>
              </div>
              <div
                className="cal-shift-group"
                role="group"
                aria-label="Select projected 1 Ramadan 1448 AH start date"
              >
                {RAMADAN_START_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`cal-shift-btn${startOption === opt.id ? ' active' : ''}`}
                    aria-pressed={startOption === opt.id}
                    onClick={() => setStartOption(opt.id)}
                  >
                    <strong>{opt.label}</strong>
                    <span>{opt.sublabel}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="cal-summary-grid" aria-live="polite">
              <div className="cal-summary-card">
                <span className="cal-summary-label">First Taraweeh</span>
                <strong>{summary.firstTaraweeh}</strong>
                <span>After Isha</span>
              </div>
              <div className="cal-summary-card">
                <span className="cal-summary-label">1 Ramadan Fast</span>
                <strong>{summary.firstFast}</strong>
                <span>Suhoor ends at Fajr</span>
              </div>
              <div className="cal-summary-card">
                <span className="cal-summary-label">Last 10 Nights Begin</span>
                <strong>{summary.lastTenStartEve}</strong>
                <span>21st day starts {summary.lastTenFirstDay}</span>
              </div>
              <div className="cal-summary-card">
                <span className="cal-summary-label">27th Night (Observed)</span>
                <strong>{summary.night27Eve}</strong>
                <span>Seek Laylat al-Qadr on all odd nights</span>
              </div>
              <div className="cal-summary-card">
                <span className="cal-summary-label">Eid al-Fitr (29 vs 30 days)</span>
                <strong>{summary.eid29}</strong>
                <span>Or {summary.eid30} if 30 days</span>
              </div>
            </div>

            <p className="cal-bang">
              One missed sunset is one missed fast. Know the dates before dawn.
            </p>
          </div>
        </section>

        <section className="container cal-section">
          <div className="cal-section-head">
            <div>
              <span className="section-label">1448 AH Daily Schedule</span>
              <h2>30-Day Ramadan 2027 Calendar</h2>
            </div>
            <Link to="/autophagy-calculator" className="cal-inline-cta">
              Calculate your daily Suhoor-to-Maghrib hours →
            </Link>
          </div>

          <div className="cal-table-wrap">
            <table className="cal-table">
              <thead>
                <tr>
                  <th scope="col">Ramadan</th>
                  <th scope="col">Gregorian Date</th>
                  <th scope="col">Day</th>
                  <th scope="col">Ten-Day Phase</th>
                  <th scope="col">Worship &amp; Moon Note</th>
                </tr>
              </thead>
              <tbody>
                {days.map((row) => (
                  <tr
                    key={row.hijriDay}
                    className={
                      row.isOddLastTen
                        ? 'cal-row--highlight'
                        : row.hijriDay === 1 || row.hijriDay >= 29
                          ? 'cal-row--milestone'
                          : undefined
                    }
                  >
                    <td className="cal-num">{row.hijriDay} Ramadan</td>
                    <td className="cal-num">{row.gregorianLabel}</td>
                    <td>{row.weekday}</td>
                    <td>
                      <span className="cal-ashra-pill">{row.ashra}</span>
                    </td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="container cal-section">
          <div className="cal-section-head">
            <div>
              <span className="section-label">Year-Round Fasting · 1448–1449 AH</span>
              <h2>Key 2027 Islamic Fasting Milestones</h2>
              <p className="cal-muted">
                Every Islamic day starts at sunset (Maghrib). Confirm moon
                announcements with your local mosque before Ramadan, Eid,
                Dhul-Hijjah, and Muharram.
              </p>
            </div>
          </div>

          <div className="cal-milestones-grid">
            {KEY_ISLAMIC_DATES_2027.map((item) => (
              <article key={item.title} className="cal-milestone-card">
                <span className="cal-milestone-hijri">{item.hijri}</span>
                <h3>{item.title}</h3>
                <strong>{item.projectedGregorian}</strong>
                <p>{item.guidance}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container cal-section">
          <div className="cal-section-head">
            <div>
              <span className="section-label">Ayyam al-Beed (13th, 14th, 15th)</span>
              <h2>2027 White Days Sunnah Fasting Calendar</h2>
              <p className="cal-muted">
                Alongside weekly Monday and Thursday Sunnah fasts, fasting the
                three bright-moon days each Hijri month keeps your worship rhythm
                steady all year. As you scan the months below,{' '}
                <em>save the White Days on your phone</em> or track them inside
                RamadanFastTrack. Notice the Dhul-Hijjah caveat in row 5 that
                many generic calendars overlook.
              </p>
            </div>
          </div>

          <div className="cal-table-wrap">
            <table className="cal-table">
              <thead>
                <tr>
                  <th scope="col">Hijri Month</th>
                  <th scope="col">Projected White Days (13–15)</th>
                  <th scope="col">Weekdays</th>
                  <th scope="col">Fasting Note</th>
                </tr>
              </thead>
              <tbody>
                {WHITE_DAYS_2027.map((row) => (
                  <tr key={row.hijriMonth}>
                    <td>
                      <strong>{row.hijriMonth}</strong>
                    </td>
                    <td className="cal-num">{row.projectedDates}</td>
                    <td>{row.weekdays}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="container cal-section">
          <div className="cal-panel">
            <span className="section-label">Suhoor, Iftar &amp; Cellular Cleanup</span>
            <h2>How long are Ramadan 2027 fasts in your city?</h2>
            <p className="cal-muted">
              Because Ramadan 2027 sits in February and early March, Northern
              Hemisphere fasts run shorter than June summers — typically around
              11.5 to 13.5 hours at mid-latitudes and growing minute by minute
              toward Eid. Once you have your local Fajr and Maghrib timetable,{' '}
              <em>calculate your Suhoor-to-Maghrib hours</em> in our free tool
              so you know what to expect before dawn.
            </p>
            <div className="cal-bridge-links">
              <Link to="/autophagy-calculator" className="cal-bridge-primary">
                Open Autophagy &amp; Fasting Calculator
              </Link>
              <Link to="/blog/prayer-times-accuracy">
                Why mosque &amp; app prayer times differ
              </Link>
              <Link to="/blog/suhoor-that-sustains">
                What to eat at Suhoor to stay steady
              </Link>
              <Link to="/blog/hydration-between-maghrib-and-suhoor">
                Evening hydration rhythm
              </Link>
            </div>
            <div className="cal-disclaimer" role="note">
              <strong>Religious &amp; medical note:</strong> Hijri calendar
              projections are educational planning estimates based on Umm al-Qura
              calculations — always follow your local mosque for moon sightings
              and exact Fajr/Maghrib times. Fasting guidance on this site is not
              medical advice; speak with a qualified healthcare professional
              before fasting if you have diabetes, another medical condition,
              are pregnant or nursing, or are under 18.
            </div>
          </div>
        </section>

        <section className="container cal-section">
          <div className="cal-section-head">
            <div>
              <span className="section-label">Common Questions</span>
              <h2>Ramadan 2027 Calendar FAQ</h2>
            </div>
          </div>
          <div className="cal-faq-list">
            {ramadanCalendarFaqs.map((item) => (
              <article key={item.q} className="cal-faq-item">
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="container cal-bottom-cta">
          <div className="cal-panel cal-cta-box">
            <div>
              <h2>Carry your Suhoor, Iftar, and Sunnah rhythm in one place</h2>
              <p className="cal-muted">
                Stop checking three tabs before dawn. Keep local Suhoor alerts,
                Maghrib countdowns, and educational autophagy windows in
                RamadanFastTrack — free on iOS and Android.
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
