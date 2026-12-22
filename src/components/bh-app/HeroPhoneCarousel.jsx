import { useCallback, useEffect, useRef, useState } from 'react'
import { HERO_ONBOARDING_SCREENS } from './bhAppData.js'

const LAST_IDX = HERO_ONBOARDING_SCREENS.length - 1

export default function HeroPhoneCarousel({ onDragStateChange }) {
  const viewportRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const [dragOffset, setDragOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)

  const gestureRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lockedAxis: null,
    moved: false,
    dx: 0,
  })

  // Preload & decode all 4 WebP onboarding screens cleanly for zero-flash transitions
  useEffect(() => {
    if (typeof Image === 'undefined') return
    HERO_ONBOARDING_SCREENS.forEach((screen) => {
      const img = new Image()
      img.src = screen.src
      if (img.decode) img.decode().catch(() => {})
    })
  }, [])

  const goTo = useCallback((idx) => {
    const wrapped = ((idx % HERO_ONBOARDING_SCREENS.length) + HERO_ONBOARDING_SCREENS.length) % HERO_ONBOARDING_SCREENS.length
    setActiveIdx(wrapped)
  }, [])

  const setDragActive = useCallback(
    (active) => {
      setIsDragging(active)
      onDragStateChange?.(active)
    },
    [onDragStateChange]
  )

  const onPointerDown = (e) => {
    // Only primary mouse button / touch / pen
    if (e.pointerType === 'mouse' && e.button !== 0) return
    gestureRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: null,
      moved: false,
      dx: 0,
    }
  }

  const onPointerMove = (e) => {
    const g = gestureRef.current
    if (!g.active || g.pointerId !== e.pointerId) return

    const dx = e.clientX - g.startX
    const dy = e.clientY - g.startY

    if (!g.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      if (Math.abs(dy) > Math.abs(dx) * 1.1) {
        g.lockedAxis = 'y'
        g.active = false
        return
      }
      g.lockedAxis = 'x'
      g.moved = true
      setDragActive(true)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        // Ignore if pointer already released
      }
    }

    if (g.lockedAxis === 'x') {
      g.dx = dx
      const atLeftEdge = activeIdx === 0 && dx > 0
      const atRightEdge = activeIdx === LAST_IDX && dx < 0
      const damped = atLeftEdge || atRightEdge ? dx * 0.34 : dx
      setDragOffset(damped)
    }
  }

  const finishGesture = (e) => {
    const g = gestureRef.current
    if (!g.active && g.lockedAxis !== 'x') return
    if (g.pointerId !== e.pointerId) return

    if (g.lockedAxis === 'x') {
      const width = viewportRef.current?.clientWidth || 260
      const threshold = Math.min(48, width * 0.18)
      if (g.dx <= -threshold && activeIdx < LAST_IDX) {
        setActiveIdx((prev) => Math.min(LAST_IDX, prev + 1))
      } else if (g.dx >= threshold && activeIdx > 0) {
        setActiveIdx((prev) => Math.max(0, prev - 1))
      }
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId)
        }
      } catch {
        // Safe cleanup
      }
      // Keep moved=true briefly so trailing synthetic click is ignored cleanly
      requestAnimationFrame(() => {
        gestureRef.current.moved = false
      })
    }

    g.active = false
    g.pointerId = null
    g.lockedAxis = null
    g.dx = 0
    setDragOffset(0)
    setDragActive(false)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(activeIdx + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(activeIdx - 1)
    } else if (e.key === 'Home') {
      e.preventDefault()
      goTo(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      goTo(LAST_IDX)
    }
  }

  const handleHotspotClick = (e, targetIdx) => {
    e.stopPropagation()
    if (gestureRef.current.moved) return
    goTo(targetIdx)
  }

  const activeScreen = HERO_ONBOARDING_SCREENS[activeIdx]

  return (
    <div
      ref={viewportRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Brainhunter App Interactive Onboarding Preview"
      tabIndex={0}
      className={`bh-hero-carousel${isDragging ? ' is-dragging' : ''}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finishGesture}
      onPointerCancel={finishGesture}
      onKeyDown={onKeyDown}
    >
      <span className="bh-sr-only" aria-live="polite">
        Screen {activeIdx + 1} of {HERO_ONBOARDING_SCREENS.length}: {activeScreen.title}
      </span>

      <div
        className="bh-carousel-track"
        style={{
          transform: `translate3d(calc(${-activeIdx * 100}% + ${dragOffset.toFixed(1)}px), 0, 0)`,
          transition: isDragging ? 'none' : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {HERO_ONBOARDING_SCREENS.map((screen, idx) => {
          const isActive = idx === activeIdx
          return (
            <div
              key={screen.id}
              className="bh-carousel-slide"
              aria-hidden={!isActive}
            >
              <img
                src={screen.src}
                alt={screen.alt}
                width={960}
                height={2081}
                loading="eager"
                decoding="async"
                draggable={false}
                className="bh-phone-shot"
              />

              {/* Invisible accessible hotspots aligned to native screenshot buttons */}
              {screen.hotspots.map((spot) => (
                <button
                  key={`${screen.id}-${spot.action}`}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={spot.label}
                  className={`bh-hotspot bh-hotspot-${spot.action}`}
                  style={spot.style}
                  onClick={(e) => handleHotspotClick(e, spot.targetIdx)}
                />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
