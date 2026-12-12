import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../common/Motion.jsx'
import { stats } from '../../data/content.js'

const DURATION_MS = 1400

function formatStat(raw, progress) {
  const match = raw.match(/^(\d+)(.*)$/)
  if (!match) return raw
  const [, num, suffix] = match
  return `${Math.round(Number(num) * progress)}${suffix}`
}

export default function StatsBand() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1)
      return
    }

    let rafId = 0
    let started = false

    const startAnimation = () => {
      if (started) return
      started = true
      const startTime = performance.now()
      const tick = (now) => {
        const t = Math.min((now - startTime) / DURATION_MS, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        setProgress(eased)
        if (t < 1) rafId = requestAnimationFrame(tick)
      }
      rafId = requestAnimationFrame(tick)
    }

    if (typeof IntersectionObserver === 'undefined') {
      startAnimation()
      return () => cancelAnimationFrame(rafId)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section className="stats" ref={sectionRef}><div className="container">
      <Reveal variant="up"><h2 className="stats-title">Trusted by <em>Top Companies</em></h2></Reveal>
      <div className="sgrid">
        {stats.map(([n, l], i) => <Reveal key={l} variant="scale" delay={i * 65}><b>{formatStat(n, progress)}</b><small>{l}</small></Reveal>)}
      </div>
    </div></section>
  )
}
