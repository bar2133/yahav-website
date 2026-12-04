import { useState } from 'react'
import { Pause, Play } from './Icons.jsx'

const REPEATS = 8 // enough copies to fill wide screens; must be even for the seamless loop

// Slow scrolling band of words. Decorative, so only the first copy is read by
// screen readers. Has a pause button (required for motion longer than 5 seconds)
// and also pauses on hover.
export default function Marquee({ items }) {
  const [paused, setPaused] = useState(false)

  return (
    <div className={`marquee${paused ? ' is-paused' : ''}`}>
      <ul className="marquee__track" dir="ltr">
        {Array.from({ length: REPEATS }, (_, copy) =>
          items.map((item) => (
            <li key={`${copy}-${item}`} dir="rtl" aria-hidden={copy > 0 || undefined}>
              {item}
            </li>
          )),
        )}
      </ul>
      <button
        type="button"
        className="marquee__toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'הפעלת התנועה' : 'השהיית התנועה'}
      >
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </div>
  )
}
