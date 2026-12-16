import { useCallback, useEffect, useRef, useState } from 'react'
import { JOB_CATEGORIES } from './bhAppData.js'

export default function CategoryDock() {
  const tileRefs = useRef([])
  const scalesRef = useRef(JOB_CATEGORIES.map(() => 1))
  const targetsRef = useRef(JOB_CATEGORIES.map(() => 1))
  const rafRef = useRef(0)
  const [activeIdx, setActiveIdx] = useState(-1)

  const animateDock = useCallback(() => {
    rafRef.current = 0
    let moving = false
    const factor = 0.22

    tileRefs.current.forEach((el, idx) => {
      if (!el) return
      const target = targetsRef.current[idx]
      const current = scalesRef.current[idx]
      const next = current + (target - current) * factor
      if (Math.abs(target - next) > 0.002) {
        scalesRef.current[idx] = next
        moving = true
      } else {
        scalesRef.current[idx] = target
      }
      const s = scalesRef.current[idx]
      const liftY = (1 - s) * 18
      el.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${s.toFixed(3)})`
    })

    if (moving) {
      rafRef.current = requestAnimationFrame(animateDock)
    }
  }, [])

  const scheduleTick = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(animateDock)
    }
  }, [animateDock])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const applyDistanceMagnification = useCallback(
    (centerX) => {
      if (typeof window === 'undefined' || window.innerWidth < 1024) return
      if (!window.matchMedia('(hover: hover)').matches) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const sigma = 115
      const maxExtra = 0.68

      tileRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const tileCenter = rect.left + rect.width / 2
        const dist = centerX - tileCenter
        targetsRef.current[idx] = 1 + maxExtra * Math.exp(-(dist * dist) / (2 * sigma * sigma))
      })
      scheduleTick()
    },
    [scheduleTick]
  )

  const resetMagnification = useCallback(() => {
    setActiveIdx(-1)
    targetsRef.current = JOB_CATEGORIES.map(() => 1)
    if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
      scheduleTick()
    }
  }, [scheduleTick])

  const onPointerMove = (e) => {
    if (window.innerWidth < 1024) return
    applyDistanceMagnification(e.clientX)
  }

  const onTileFocus = (idx) => {
    setActiveIdx(idx)
    const el = tileRefs.current[idx]
    if (el) {
      const r = el.getBoundingClientRect()
      applyDistanceMagnification(r.left + r.width / 2)
    }
  }

  return (
    <section className="bh-sec bh-cat-sec" aria-labelledby="bh-cat-heading">
      <div className="bh-cat-swoosh-wrap" aria-hidden="true">
        <svg className="bh-cat-swoosh" viewBox="0 0 1440 520" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="bhCatWave" x1="0%" y1="40%" x2="100%" y2="55%">
              <stop offset="0%" stopColor="#FFF0E5" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FCE8D5" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M-40 315 C240 205 560 225 890 155 C1150 100 1320 45 1480 20 V350 C1230 330 980 390 660 445 C360 495 140 480 -40 460 Z"
            fill="url(#bhCatWave)"
          />
        </svg>
      </div>
      <div className="container c bh-cat-head">
        <h2 id="bh-cat-heading" className="bh-h2">
          <em>Explore Job</em> Categories
        </h2>
        <p className="bh-sub">
          Discover opportunities across industries and find the role that fits your skills.
        </p>
      </div>

      <div
        className="bh-dock-wrap"
        onPointerMove={onPointerMove}
        onPointerLeave={resetMagnification}
      >
        <div className="bh-dock-row" role="list" aria-label="Job categories">
          {JOB_CATEGORIES.map((cat, idx) => {
            const isActive = activeIdx === idx
            return (
              <div
                key={cat.label}
                ref={(el) => (tileRefs.current[idx] = el)}
                role="listitem"
                tabIndex={0}
                aria-label={cat.label}
                className={`bh-dock-tile${isActive ? ' is-hovered' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(-1)}
                onFocus={() => onTileFocus(idx)}
                onBlur={resetMagnification}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onTileFocus(idx)
                  }
                }}
              >
                <span className="bh-dock-bubble" role="tooltip">{cat.label}</span>
                <img
                  src={cat.icon}
                  alt={cat.label}
                  width={120}
                  height={120}
                  loading="lazy"
                />
                <span className="bh-dock-mobile-label">{cat.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
