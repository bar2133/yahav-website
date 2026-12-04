import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Counts from 0 up to a value like "50+" when it scrolls into view.
// Screen readers get the final value straight away.
export default function CountUp({ value, duration = 1400 }) {
  const match = /^(\d+)(.*)$/.exec(value)
  const target = match ? Number(match[1]) : 0
  const suffix = match ? match[2] : ''
  const ref = useRef(null)
  const [current, setCurrent] = useState(() => (prefersReducedMotion() ? target : 0))

  useEffect(() => {
    const el = ref.current
    if (!match || !el || prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setCurrent(target)
      return
    }
    let frame
    let safety
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - (1 - progress) ** 3
        setCurrent(Math.round(target * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      // if the browser pauses animation frames (e.g. a background tab), still land on the real number
      safety = setTimeout(() => setCurrent(target), duration + 400)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      clearTimeout(safety)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, duration])

  if (!match) return <bdi dir="ltr">{value}</bdi>

  return (
    <bdi dir="ltr" ref={ref} className="count-up">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {current}
        {suffix}
      </span>
    </bdi>
  )
}
