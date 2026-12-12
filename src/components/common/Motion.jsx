import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function ScrollProgress() {
  const [ratio, setRatio] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setRatio(max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="scroll-prog" aria-hidden="true">
      <span style={{ transform: `scaleX(${ratio})` }} />
    </div>
  )
}

export function Reveal({ children, variant = 'up', delay = 0, immediate = false, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (shown) return
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(id)
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shown, immediate])

  return (
    <Tag
      ref={ref}
      className={`rv rv-${variant}${shown ? ' in' : ''}${className ? ' ' + className : ''}`}
      style={{ '--d': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}

export function SplitWords({ lines, as: Tag = 'h1', className = '', immediate = false, baseDelay = 60 }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(() => prefersReducedMotion())

  useEffect(() => {
    if (shown) return
    if (immediate) {
      const id = requestAnimationFrame(() => setShown(true))
      return () => cancelAnimationFrame(id)
    }
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shown, immediate])

  let wordIdx = 0

  return (
    <Tag ref={ref} className={`split-text${shown ? ' in' : ''}${className ? ' ' + className : ''}`}>
      {lines.map((segments, li) => (
        <span key={li} className="split-line">
          {segments.map(([text, accent], si) => {
            const words = text.split(' ').filter(Boolean)
            const content = words.map((w, wi) => {
              const idx = wordIdx++
              return (
                <span key={`${si}-${wi}`} className="w-clip">
                  <span className="w" style={{ '--wd': `${baseDelay + idx * 45}ms` }}>
                    {w}
                    {wi < words.length - 1 ? '\u00A0' : ''}
                  </span>
                </span>
              )
            })
            return (
              <span key={si}>
                {accent ? <em>{content}</em> : content}
                {si < segments.length - 1 ? '\u00A0' : ''}
              </span>
            )
          })}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  )
}

export function useSpotlightHover(containerRef) {
  useEffect(() => {
    const root = containerRef.current
    if (!root || typeof window === 'undefined') return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || prefersReducedMotion()) return

    const selector = '.card, .dom, .why-card, .tech-card, .step, .cinfo-card, .post'
    let active = null

    const reset = (el) => {
      if (!el) return
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
      el.removeAttribute('data-spot')
    }

    const onMove = (e) => {
      const card = e.target.closest(selector)
      if (active && active !== card) reset(active)
      if (!card) {
        active = null
        return
      }
      active = card
      const rect = card.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const rx = ((0.5 - y / rect.height) * 5).toFixed(2)
      const ry = ((x / rect.width - 0.5) * 5).toFixed(2)
      card.style.setProperty('--mx', `${x.toFixed(1)}px`)
      card.style.setProperty('--my', `${y.toFixed(1)}px`)
      card.style.setProperty('--rx', `${rx}deg`)
      card.style.setProperty('--ry', `${ry}deg`)
      card.setAttribute('data-spot', '1')
    }

    const onLeave = () => {
      reset(active)
      active = null
    }

    root.addEventListener('pointermove', onMove)
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      reset(active)
    }
  }, [containerRef])
}
