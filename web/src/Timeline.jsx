import { useRef } from 'react'

// Horizontal timeline with a tick for every year, labelled major ticks every
// 10 years, and a draggable marker for the selected year.
export default function Timeline({ years, yearIndex, onChange }) {
  const trackRef = useRef(null)
  const last = years.length - 1
  const pct = (index) => (last === 0 ? 0 : (index / last) * 100)

  const indexFromPointer = (clientX) => {
    const rect = trackRef.current.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    return Math.round(ratio * last)
  }

  const onPointerDown = (event) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    onChange(indexFromPointer(event.clientX))
  }

  const onPointerMove = (event) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      onChange(indexFromPointer(event.clientX))
    }
  }

  const onKeyDown = (event) => {
    const steps = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -10, PageUp: 10 }
    let next = null
    if (event.key in steps) next = yearIndex + steps[event.key]
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = last
    if (next === null) return
    event.preventDefault()
    onChange(Math.min(last, Math.max(0, next)))
  }

  return (
    <div className="timeline">
      <div className="timeline-head">
        <span>Year</span>
        <strong>{years[yearIndex]}</strong>
      </div>
      <div
        className="timeline-track"
        ref={trackRef}
        role="slider"
        tabIndex={0}
        aria-label="Year"
        aria-valuemin={years[0]}
        aria-valuemax={years[last]}
        aria-valuenow={years[yearIndex]}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onKeyDown={onKeyDown}
      >
        <div className="timeline-line" />
        <div className="timeline-progress" style={{ width: `${pct(yearIndex)}%` }} />
        {years.map((year, index) => {
          const major = year % 10 === 0
          return (
            <div
              key={year}
              className={`timeline-tick${major ? ' major' : ''}`}
              style={{ left: `${pct(index)}%` }}
            >
              {major && <span>{year}</span>}
            </div>
          )
        })}
        <div className="timeline-marker" style={{ left: `${pct(yearIndex)}%` }} />
      </div>
    </div>
  )
}
