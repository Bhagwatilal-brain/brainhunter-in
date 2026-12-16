import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Icon from '../common/Icon.jsx'
import { IPhoneMockup } from './PhoneMockup.jsx'
import { ONE_PLACE_STEPS } from './bhAppData.js'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function OnePlaceSteps() {
  const stageRef = useRef(null)
  const screenRefs = useRef([])
  const copyRefs = useRef([])
  const capsuleRef = useRef(null)
  const slotRefs = useRef([])
  const stRef = useRef(null)
  const [deskActiveIdx, setDeskActiveIdx] = useState(0)

  // Preload & decode showcase visuals ahead of pin
  useEffect(() => {
    if (typeof Image === 'undefined') return
    ONE_PLACE_STEPS.forEach((s) => {
      const img = new Image()
      img.src = s.visual
      if (img.decode) img.decode().catch(() => {})
    })
  }, [])

  // Responsive pinned phone showcase: desktop (>=1024px) unchanged; mobile/tablet uses stable toolbar-safe native pin
  useEffect(() => {
    const stage = stageRef.current
    if (!stage || typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const navEl = document.querySelector('header.nav')
    const getNavH = () => (navEl ? navEl.offsetHeight : 60)
    const syncNavVar = () => {
      stage.style.setProperty('--nav-h', `${getNavH()}px`)
    }

    const getSlotY = (idx) => {
      const slot = slotRefs.current[idx]
      const cap = capsuleRef.current
      if (!slot || !cap) return idx * 48
      return Math.round(slot.offsetTop + slot.offsetHeight / 2 - cap.offsetHeight / 2)
    }

    const resetStepsVisuals = () => {
      screenRefs.current.forEach((el, i) => {
        if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 10 })
      })
      copyRefs.current.forEach((el, i) => {
        if (el) gsap.set(el, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 10 })
      })
      if (capsuleRef.current) gsap.set(capsuleRef.current, { y: () => getSlotY(0) })
    }

    const mm = gsap.matchMedia()

    // Desktop (>= 1024px): preserve exact existing showcase behavior
    mm.add('(min-width: 1024px)', () => {
      syncNavVar()
      resetStepsVisuals()

      let lastIdx = 0
      const updateActiveIcon = (p) => {
        const idx = p < 0.21 ? 0 : p < 0.46 ? 1 : p < 0.71 ? 2 : 3
        if (idx !== lastIdx) {
          lastIdx = idx
          setDeskActiveIdx(idx)
        }
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: () => `top ${getNavH()}px`,
          end: () => `+=${Math.round(window.innerHeight * 2.75)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefresh: () => syncNavVar(),
          onUpdate: (self) => updateActiveIcon(self.progress),
        },
      })
      stRef.current = tl.scrollTrigger

      // 0–17%: Step 1 holds steady | 17–25%: Transition 1 -> 2
      tl.to(copyRefs.current[0], { opacity: 0, y: -10, duration: 0.025 }, 0.17)
        .to(screenRefs.current[0], { opacity: 0, y: -8, duration: 0.025 }, 0.185)
        .to(capsuleRef.current, { y: () => getSlotY(1), duration: 0.045, ease: 'power2.inOut' }, 0.185)
        .fromTo(screenRefs.current[1], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.205)
        .fromTo(copyRefs.current[1], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.22)

      // 25–42%: Step 2 holds steady | 42–50%: Transition 2 -> 3
        .to(copyRefs.current[1], { opacity: 0, y: -10, duration: 0.025 }, 0.42)
        .to(screenRefs.current[1], { opacity: 0, y: -8, duration: 0.025 }, 0.435)
        .to(capsuleRef.current, { y: () => getSlotY(2), duration: 0.045, ease: 'power2.inOut' }, 0.435)
        .fromTo(screenRefs.current[2], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.455)
        .fromTo(copyRefs.current[2], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.47)

      // 50–67%: Step 3 holds steady | 67–75%: Transition 3 -> 4
        .to(copyRefs.current[2], { opacity: 0, y: -10, duration: 0.025 }, 0.67)
        .to(screenRefs.current[2], { opacity: 0, y: -8, duration: 0.025 }, 0.685)
        .to(capsuleRef.current, { y: () => getSlotY(3), duration: 0.045, ease: 'power2.inOut' }, 0.685)
        .fromTo(screenRefs.current[3], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.705)
        .fromTo(copyRefs.current[3], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.72)

      // 75–95%: Step 4 holds steady | 95–100%: copy exits cleanly before unpin
        .to(copyRefs.current[3], { opacity: 0, y: -8, duration: 0.05 }, 0.95)
        .to({}, { duration: 0.001 }, 1)

      return () => {
        stRef.current = null
      }
    })

    // Mobile & Portrait Tablet (< 1024px): stable toolbar-safe native scroll, zero snap, solid Step 4 exit
    mm.add('(max-width: 1023px)', () => {
      syncNavVar()
      resetStepsVisuals()

      // Capture fixed pixel scroll distance once per breakpoint init (immune to dynamic browser address bar changes)
      const stableNavH = getNavH()
      const stableBaseH = Math.max(
        480,
        stage.clientHeight || document.documentElement.clientHeight || window.innerHeight
      )
      const stableTravelDist = Math.round(stableBaseH * 1.95)

      let lastIdx = 0
      const updateActiveIcon = (p) => {
        const idx = p < 0.21 ? 0 : p < 0.46 ? 1 : p < 0.71 ? 2 : 3
        if (idx !== lastIdx) {
          lastIdx = idx
          setDeskActiveIdx(idx)
        }
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: `top ${stableNavH}px`,
          end: `+=${stableTravelDist}`,
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 0,
          invalidateOnRefresh: false,
          onUpdate: (self) => updateActiveIcon(self.progress),
        },
      })
      stRef.current = tl.scrollTrigger

      // 0–17%: Step 1 | 17–25%: 1 -> 2
      tl.to(copyRefs.current[0], { opacity: 0, y: -10, duration: 0.025 }, 0.17)
        .to(screenRefs.current[0], { opacity: 0, y: -8, duration: 0.025 }, 0.185)
        .to(capsuleRef.current, { y: () => getSlotY(1), duration: 0.045, ease: 'power2.inOut' }, 0.185)
        .fromTo(screenRefs.current[1], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.205)
        .fromTo(copyRefs.current[1], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.22)

      // 25–42%: Step 2 | 42–50%: 2 -> 3
        .to(copyRefs.current[1], { opacity: 0, y: -10, duration: 0.025 }, 0.42)
        .to(screenRefs.current[1], { opacity: 0, y: -8, duration: 0.025 }, 0.435)
        .to(capsuleRef.current, { y: () => getSlotY(2), duration: 0.045, ease: 'power2.inOut' }, 0.435)
        .fromTo(screenRefs.current[2], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.455)
        .fromTo(copyRefs.current[2], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.47)

      // 50–67%: Step 3 | 67–75%: 3 -> 4
        .to(copyRefs.current[2], { opacity: 0, y: -10, duration: 0.025 }, 0.67)
        .to(screenRefs.current[2], { opacity: 0, y: -8, duration: 0.025 }, 0.685)
        .to(capsuleRef.current, { y: () => getSlotY(3), duration: 0.045, ease: 'power2.inOut' }, 0.685)
        .fromTo(screenRefs.current[3], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.03 }, 0.705)
        .fromTo(copyRefs.current[3], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.03 }, 0.72)

      // 75–100%: Keep Step 4 (Track & Get Help) solid all the way to natural pin release into FAQ
        .to({}, { duration: 0.28 }, 0.72)

      return () => {
        stRef.current = null
      }
    })

    return () => {
      mm.revert()
      stRef.current = null
    }
  }, [])

  const jumpToStep = (idx) => {
    setDeskActiveIdx(idx)
    const st = stRef.current
    if (st) {
      const stopProgress = [0.08, 0.33, 0.58, 0.85][idx] ?? 0
      const targetY = st.start + stopProgress * (st.end - st.start)
      if (window.__bhLenis) {
        window.__bhLenis.scrollTo(targetY, { duration: 0.65 })
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    }
  }

  return (
    <section className="bh-sec bh-oneplace-sec" aria-labelledby="bh-oneplace-heading">
      {/* Heading sits outside the pinned showcase stage so it scrolls away cleanly */}
      <div className="container c bh-oneplace-head-wrap">
        <h2 id="bh-oneplace-heading" className="bh-h2 bh-oneplace-h2">
          Everything You Need in{' '}
          <br />
          <em>One Place</em>
        </h2>
      </div>

      {/* Desktop pinned showcase stage: Left Vertical Indicator -> Center Stationary Phone -> Bold Description */}
      <div ref={stageRef} className="bh-oneplace-stage">
        <div className="bh-oneplace-track-layout">
          {/* Persistent stationary iPhone frame at ~41% vw + anchored left vertical progress track */}
          <div className="bh-oneplace-phone-col">
            <div className="bh-rail" role="tablist" aria-label="Onboarding steps">
              <div className="bh-rail-track" aria-hidden="true" />
              <div ref={capsuleRef} className="bh-rail-capsule" aria-hidden="true">
                <Icon name={ONE_PLACE_STEPS[deskActiveIdx]?.iconName} size={20} />
              </div>
              {ONE_PLACE_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  ref={(el) => (slotRefs.current[idx] = el)}
                  type="button"
                  role="tab"
                  aria-selected={deskActiveIdx === idx}
                  aria-label={`Step ${s.id}: ${s.lead}`}
                  className={`bh-rail-slot${deskActiveIdx === idx ? ' active' : ''}`}
                  onClick={() => jumpToStep(idx)}
                >
                  <span className="bh-rail-dot" />
                </button>
              ))}
            </div>

            <IPhoneMockup className="bh-step-phone">
              <div className="bh-step-screen-stack">
                {ONE_PLACE_STEPS.map((step, idx) => (
                  <div
                    key={step.id}
                    ref={(el) => (screenRefs.current[idx] = el)}
                    className={`bh-step-screen${deskActiveIdx === idx ? ' is-mob-active' : ''}`}
                    aria-hidden={deskActiveIdx !== idx}
                  >
                    <div className="bh-step-screen-top">
                      <span className="bh-step-badge">{step.badge}</span>
                      <span className="bh-step-count">0{step.id} / 04</span>
                    </div>
                    <div className="bh-step-screen-hero">
                      <img src={step.visual} alt={step.cardTitle} width={96} height={96} />
                    </div>
                    <div className="bh-step-screen-info">
                      <strong>{step.cardTitle}</strong>
                      <small>{step.cardSub}</small>
                    </div>
                    <div className="bh-step-mini-shot">
                      <img src="/assets/home-screen-bh-app.jpg" alt="Brainhunter app view" />
                    </div>
                  </div>
                ))}
              </div>
            </IPhoneMockup>
          </div>

          {/* Right synchronized bold statement starting ~54% vw */}
          <div className="bh-oneplace-copy-col">
            <div className="bh-step-copy-stack">
              {ONE_PLACE_STEPS.map((step, idx) => (
                <p
                  key={step.id}
                  ref={(el) => (copyRefs.current[idx] = el)}
                  className={`bh-step-statement${deskActiveIdx === idx ? ' is-mob-active' : ''}`}
                >
                  <strong>{step.lead} :</strong> {step.body}
                </p>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
