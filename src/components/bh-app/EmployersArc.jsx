import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { EMPLOYER_FEATURES } from './bhAppData.js'

// Upward semicircular orange arch enclosing the freestanding 3D illustration
const SVG_W = 800
const SVG_H = 250
const CX = 400
const CY = 330
const RADIUS = 290
const STEP_RAD = (20 * Math.PI) / 180
const ARC_PATH_D = 'M 131.1 221.4 A 290 290 0 0 1 668.9 221.4'
const ARC_ANGLES_RAD = EMPLOYER_FEATURES.map(
  (_, i) => -Math.PI / 2 + (i - (EMPLOYER_FEATURES.length - 1) / 2) * STEP_RAD
)

function getArcPoint(idx) {
  const theta = ARC_ANGLES_RAD[idx] ?? -Math.PI / 2
  return {
    x: CX + RADIUS * Math.cos(theta),
    y: CY + RADIUS * Math.sin(theta),
  }
}

export default function EmployersArc() {
  const secRef = useRef(null)
  const pillRefs = useRef([])
  const indicatorRef = useRef(null)
  const arcDotRef = useRef(null)
  const outIconRef = useRef(null)
  const inIconRef = useRef(null)
  const outCopyRef = useRef(null)
  const inCopyRef = useRef(null)
  const tabsRef = useRef(null)
  const tlRef = useRef(null)
  const currentIdxRef = useRef(0)
  const inViewRef = useRef(false)
  const pausedRef = useRef(false)
  const timerRef = useRef(0)

  const [state, setState] = useState({
    active: 0,
    outgoing: null,
    dir: 1,
    tick: 0,
  })

  const syncGeometry = useCallback((idx) => {
    const btn = pillRefs.current[idx]
    const indicator = indicatorRef.current
    if (btn && indicator) {
      gsap.set(indicator, {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        opacity: 1,
      })
    }
    if (arcDotRef.current) {
      const pt = getArcPoint(idx)
      arcDotRef.current.setAttribute('cx', pt.x.toFixed(1))
      arcDotRef.current.setAttribute('cy', pt.y.toFixed(1))
    }
  }, [])

  const selectTab = useCallback((nextIdx) => {
    const wrapped =
      ((nextIdx % EMPLOYER_FEATURES.length) + EMPLOYER_FEATURES.length) %
      EMPLOYER_FEATURES.length
    const prev = currentIdxRef.current
    if (wrapped === prev) return
    const isWrapToFirst = prev === EMPLOYER_FEATURES.length - 1 && wrapped === 0
    currentIdxRef.current = wrapped
    setState((s) => ({
      active: wrapped,
      outgoing: isWrapToFirst ? null : prev,
      dir: wrapped > prev ? 1 : -1,
      tick: s.tick + 1,
    }))
  }, [])

  // Auto-advance tabs 1 -> 2 -> 3 -> ... -> 6 every 2 seconds while visible & not paused
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const stopTimer = () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current)
        timerRef.current = 0
      }
    }

    const startTimer = () => {
      stopTimer()
      if (!inViewRef.current || pausedRef.current || document.hidden) return
      timerRef.current = window.setInterval(() => {
        selectTab(currentIdxRef.current + 1)
      }, 2000)
    }

    const el = secRef.current
    let io = null
    if (el && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          inViewRef.current = Boolean(entries[0]?.isIntersecting)
          if (inViewRef.current) startTimer()
          else stopTimer()
        },
        { threshold: 0.2 }
      )
      io.observe(el)
    } else {
      inViewRef.current = true
      startTimer()
    }

    const onVis = () => {
      if (document.hidden) stopTimer()
      else startTimer()
    }
    document.addEventListener('visibilitychange', onVis)

    const resetOnInteract = () => {
      if (inViewRef.current && !pausedRef.current && !document.hidden) {
        startTimer()
      }
    }
    const tabsEl = tabsRef.current
    tabsEl?.addEventListener('click', resetOnInteract, { passive: true })

    return () => {
      stopTimer()
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      tabsEl?.removeEventListener('click', resetOnInteract)
    }
  }, [selectTab])

  useLayoutEffect(() => {
    const { active, outgoing, dir, tick } = state
    const btn = pillRefs.current[active]
    const indicator = indicatorRef.current
    const dot = arcDotRef.current

    const onResize = () => requestAnimationFrame(() => syncGeometry(currentIdxRef.current))
    window.addEventListener('resize', onResize, { passive: true })

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (tick === 0 || reduced || outgoing === null) {
      tlRef.current?.kill()
      syncGeometry(active)
      if (inIconRef.current) gsap.set(inIconRef.current, { opacity: 1, scale: 1, x: 0, y: 0 })
      if (inCopyRef.current) gsap.set(inCopyRef.current, { opacity: 1, y: 0 })
      return () => window.removeEventListener('resize', onResize)
    }

    tlRef.current?.kill()
    const tl = gsap.timeline({ defaults: { overwrite: 'auto' } })
    tlRef.current = tl

    // Synchronized pill background indicator transition
    if (btn && indicator) {
      tl.to(
        indicator,
        {
          x: btn.offsetLeft,
          y: btn.offsetTop,
          width: btn.offsetWidth,
          height: btn.offsetHeight,
          duration: 0.42,
          ease: 'power2.inOut',
        },
        0
      )
    }

    // Arc dot smoothly moves along the thin orange semicircle
    if (dot) {
      const fromPt = getArcPoint(outgoing)
      const toPt = getArcPoint(active)
      const startTheta = ARC_ANGLES_RAD[outgoing] ?? -Math.PI / 2
      const endTheta = ARC_ANGLES_RAD[active] ?? -Math.PI / 2
      const proxy = { theta: startTheta }
      tl.to(
        proxy,
        {
          theta: endTheta,
          duration: 0.55,
          ease: 'power2.inOut',
          onUpdate: () => {
            const x = CX + RADIUS * Math.cos(proxy.theta)
            const y = CY + RADIUS * Math.sin(proxy.theta)
            dot.setAttribute('cx', x.toFixed(1))
            dot.setAttribute('cy', y.toFixed(1))
          },
          onComplete: () => {
            dot.setAttribute('cx', toPt.x.toFixed(1))
            dot.setAttribute('cy', toPt.y.toFixed(1))
          },
        },
        0
      )
      dot.setAttribute('cx', fromPt.x.toFixed(1))
      dot.setAttribute('cy', fromPt.y.toFixed(1))
    }

    // Curved illustration transition along the bottom arc
    if (outIconRef.current) {
      tl.fromTo(
        outIconRef.current,
        { x: 0, y: 0, scale: 1, opacity: 1 },
        { x: dir * -56, y: -16, scale: 0.72, opacity: 0, duration: 0.28, ease: 'power2.in' },
        0
      )
    }
    if (inIconRef.current) {
      tl.fromTo(
        inIconRef.current,
        { x: dir * 56, y: -16, scale: 0.68, opacity: 0 },
        { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.46, ease: 'back.out(1.4)' },
        0.12
      )
    }

    // Synchronized title + description crossfade
    if (outCopyRef.current) {
      tl.fromTo(
        outCopyRef.current,
        { y: 0, opacity: 1 },
        { y: -8, opacity: 0, duration: 0.22, ease: 'power2.in' },
        0
      )
    }
    if (inCopyRef.current) {
      tl.fromTo(
        inCopyRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, ease: 'power2.out' },
        0.16
      )
    }

    return () => {
      window.removeEventListener('resize', onResize)
      tl.kill()
    }
  }, [state, syncGeometry])

  const onTabKeyDown = (e, idx) => {
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % EMPLOYER_FEATURES.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + EMPLOYER_FEATURES.length) % EMPLOYER_FEATURES.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = EMPLOYER_FEATURES.length - 1
    if (next === null) return
    e.preventDefault()
    selectTab(next)
    pillRefs.current[next]?.focus()
  }

  const activeItem = EMPLOYER_FEATURES[state.active]
  const outgoingItem = state.outgoing !== null ? EMPLOYER_FEATURES[state.outgoing] : null

  const handlePauseEnter = () => {
    pausedRef.current = true
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = 0
    }
  }

  const handlePauseLeave = () => {
    pausedRef.current = false
    if (inViewRef.current && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (timerRef.current) window.clearInterval(timerRef.current)
      timerRef.current = window.setInterval(() => {
        selectTab(currentIdxRef.current + 1)
      }, 2000)
    }
  }

  return (
    <section ref={secRef} className="bh-sec bh-emp-sec" aria-labelledby="bh-emp-heading">
      <div className="container c">
        <h2 id="bh-emp-heading" className="bh-h2 bh-emp-title">
          Key Features for <em>Employers</em>
        </h2>
        <p className="bh-sub bh-emp-sub">
          AI-driven tools to find, verify and hire the right talent faster.
        </p>

        {/* Semicircular orange arc + freestanding 3D illustration */}
        <div className="bh-arc-stage">
          <svg
            className="bh-arc-svg"
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bhEmpArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ea6a12" stopOpacity="0.16" />
                <stop offset="50%" stopColor="#ff9a4d" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#ea6a12" stopOpacity="0.16" />
              </linearGradient>
            </defs>
            <path
              d={ARC_PATH_D}
              stroke="url(#bhEmpArcGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {ARC_ANGLES_RAD.length > 0 && (
              <circle
                ref={arcDotRef}
                cx={getArcPoint(0).x}
                cy={getArcPoint(0).y}
                r="7"
                fill="#ea6a12"
                stroke="#0a1f44"
                strokeWidth="2.5"
              />
            )}
          </svg>

          <div className="bh-emp-illust-stage">
            <div className="bh-emp-illust-glow" aria-hidden="true" />
            {outgoingItem && (
              <div
                key={`out-${state.tick}-${outgoingItem.num}`}
                ref={outIconRef}
                className="bh-emp-illust is-out"
                aria-hidden="true"
              >
                <img src={outgoingItem.icon} alt="" width={190} height={190} />
              </div>
            )}
            <div
              key={`in-${state.tick}-${activeItem.num}`}
              ref={inIconRef}
              className="bh-emp-illust is-in"
            >
              <img src={activeItem.icon} alt={activeItem.title} width={190} height={190} />
            </div>
          </div>

          <div
            id="bh-emp-panel"
            role="tabpanel"
            aria-labelledby={`bh-emp-tab-${activeItem.num}`}
            className="bh-arc-copy-stage"
          >
            {outgoingItem && (
              <div
                key={`copy-out-${state.tick}-${outgoingItem.num}`}
                ref={outCopyRef}
                className="bh-arc-copy-layer is-out"
                aria-hidden="true"
              >
                <h3>{outgoingItem.title}</h3>
                <p>{outgoingItem.desc}</p>
              </div>
            )}
            <div
              key={`copy-in-${state.tick}-${activeItem.num}`}
              ref={inCopyRef}
              className="bh-arc-copy-layer is-in"
            >
              <h3>{activeItem.title}</h3>
              <p>{activeItem.desc}</p>
            </div>
          </div>
        </div>

        {/* Six compact feature selection pills in 2 balanced rows */}
        <div
          ref={tabsRef}
          className="bh-arc-tabs"
          role="tablist"
          aria-label="Employer features"
          onMouseEnter={handlePauseEnter}
          onMouseLeave={handlePauseLeave}
        >
          <span ref={indicatorRef} className="bh-arc-indicator" aria-hidden="true" />
          {EMPLOYER_FEATURES.map((feat, idx) => {
            const isActive = idx === state.active
            return (
              <button
                key={feat.title}
                id={`bh-emp-tab-${feat.num}`}
                ref={(el) => (pillRefs.current[idx] = el)}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="bh-emp-panel"
                tabIndex={isActive ? 0 : -1}
                className={`bh-arc-pill${isActive ? ' active' : ''}`}
                onClick={() => selectTab(idx)}
                onKeyDown={(e) => onTabKeyDown(e, idx)}
              >
                <span className="bh-pill-num">{feat.num}</span>
                <span className="bh-pill-label">{feat.title}</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
