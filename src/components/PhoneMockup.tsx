import './PhoneMockup.css'

type PhoneVariant = 'dashboard' | 'countdown' | 'prayers'

export default function PhoneMockup({
  variant = 'dashboard',
  className = '',
}: {
  variant?: PhoneVariant
  className?: string
}) {
  return (
    <div className={`phone-mockup ${className}`}>
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="phone-screen">
          {variant === 'countdown' ? (
            <div className="phone-countdown">
              <p className="screen-kicker">Today · Day 12</p>
              <p className="screen-title">Iftar in</p>
              <strong className="countdown-time">04:18:22</strong>
              <div className="countdown-bar">
                <div className="countdown-bar-fill" />
              </div>
              <div className="countdown-meta">
                <span>Autophagy ~14h</span>
                <span>Iftar 6:31 PM</span>
              </div>
            </div>
          ) : variant === 'prayers' ? (
            <div className="phone-prayers">
              <p className="screen-title">Prayer Times</p>
              {[
                ['Fajr', '4:42'],
                ['Dhuhr', '12:08'],
                ['Asr', '3:24'],
                ['Maghrib', '6:31'],
                ['Isha', '7:48'],
              ].map(([name, time]) => (
                <div
                  key={name}
                  className={`prayer-row${name === 'Maghrib' ? ' prayer-row--next' : ''}`}
                >
                  <span>{name}</span>
                  <strong>{time}</strong>
                </div>
              ))}
            </div>
          ) : (
            <div className="phone-app">
              <p className="app-greeting">Assalamu Alaikum</p>
              <div className="app-card">
                <span className="app-card-label">Autophagy status</span>
                <strong>Active · 14h 20m</strong>
              </div>
              <ul className="app-menu">
                <li>Ramadan fasting tracker</li>
                <li>Autophagy timeline</li>
                <li>Suhoor & Iftar alerts</li>
                <li>Prayer times</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
