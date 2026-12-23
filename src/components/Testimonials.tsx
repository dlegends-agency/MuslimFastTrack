import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, WheelEvent as ReactWheelEvent } from 'react'
import ScrollReveal from './ScrollReveal'
import './Testimonials.css'

const testimonials = [
  {
    name: 'Amina R.',
    role: 'Ramadan faster',
    rating: '5.0',
    quote:
      'I finally understand both my Iftar countdown and when autophagy may start. Faith and clarity in one place.',
  },
  {
    name: 'Yusuf H.',
    role: 'Intermittent faster year-round',
    rating: '5.0',
    quote:
      'Prayer times for Ramadan, autophagy timeline for every fast. This is the tracker I wish I had years ago.',
  },
  {
    name: 'Fatima K.',
    role: 'Busy parent',
    rating: '5.0',
    quote:
      'Suhoor reminders keep our household on time, and the autophagy view helps me stay motivated through long days.',
  },
  {
    name: 'Omar S.',
    role: 'Traveling professional',
    rating: '5.0',
    quote:
      'Location-based Maghrib times plus personalized healing windows — even when I change cities mid-Ramadan.',
  },
]

const STACK_DEPTH = 3

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const total = testimonials.length
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    dragging: false,
    locked: false,
  })
  const wheelLock = useRef(false)

  const goTo = useCallback(
    (index: number) => {
      const next = ((index % total) + total) % total
      setActive(next)
    },
    [total],
  )

  const goNext = useCallback(() => goTo(active + 1), [active, goTo])
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo])

  useEffect(() => {
    const timer = setInterval(goNext, 7000)
    return () => clearInterval(timer)
  }, [goNext])

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      dragging: true,
      locked: false,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag.dragging || drag.locked || event.pointerId !== drag.pointerId) return

    const delta = event.clientX - drag.startX
    if (Math.abs(delta) < 48) return

    drag.locked = true
    if (delta < 0) goNext()
    else goPrev()
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (event.pointerId !== drag.pointerId) return
    drag.dragging = false
    drag.locked = false
    drag.pointerId = -1
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  function onWheel(event: ReactWheelEvent<HTMLDivElement>) {
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
    if (Math.abs(delta) < 8 || wheelLock.current) return

    event.preventDefault()
    wheelLock.current = true
    if (delta > 0) goNext()
    else goPrev()
    window.setTimeout(() => {
      wheelLock.current = false
    }, 420)
  }

  const stack = Array.from({ length: Math.min(STACK_DEPTH, total) }, (_, depth) => {
    const index = (active + depth) % total
    return { ...testimonials[index], index, depth }
  })

  return (
    <section id="testimonials" className="testimonials section-dark">
      <div className="container testimonials-layout">
        <ScrollReveal className="testimonials-intro">
          <span className="section-label">Testimonials</span>
          <h2 className="testimonials-title">Why They Track With Us</h2>
          <p className="testimonials-desc">
            Muslims use RamadanFastTrack to stay on time for worship — and to
            understand when autophagy may begin during the fast.
          </p>
          <div className="testimonials-stat">
            <strong className="testimonials-stat-value">2</strong>
            <div className="testimonials-stat-meta">
              <span>Trackers in one app</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal className="testimonials-panel" delay={120}>
          <div
            className="testimonial-stack"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onWheel={onWheel}
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
          >
            {stack
              .slice()
              .reverse()
              .map((item) => (
                <article
                  key={`${item.name}-${item.index}`}
                  className={`testimonial-card depth-${item.depth}${item.depth === 0 ? ' is-active' : ''}`}
                  aria-hidden={item.depth !== 0}
                >
                  <div className="testimonial-rating-row">
                    <span className="testimonial-rating-badge">Rating</span>
                    <div className="testimonial-stars" role="img" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <strong className="testimonial-score">{item.rating}</strong>
                  </div>

                  <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>

                  <div className="testimonial-author">
                    <strong>{item.name}</strong>
                    <span>{item.role}</span>
                  </div>
                </article>
              ))}
          </div>

          <div className="testimonial-dots" role="group" aria-label="Choose testimonial">
            {testimonials.map((t, index) => (
              <button
                key={t.name}
                type="button"
                className={`testimonial-dot${index === active ? ' active' : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Show testimonial from ${t.name}`}
                aria-current={index === active ? 'true' : undefined}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
