import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { APP_STORE_URL, PLAY_STORE_URL } from '../data/content.js'
import { IPhoneMockup, AppWelcomeScreen, AppJobsPreviewScreen, AppTrackerPreviewScreen } from '../components/bh-app/PhoneMockup.jsx'
import CategoryDock from '../components/bh-app/CategoryDock.jsx'
import EmployersArc from '../components/bh-app/EmployersArc.jsx'
import OnePlaceSteps from '../components/bh-app/OnePlaceSteps.jsx'
import FaqSection from '../components/bh-app/FaqSection.jsx'
import {
  CTA_FLOAT_ICONS,
  ROTATING_WORDS,
  SEEKER_FEATURES,
} from '../components/bh-app/bhAppData.js'
import '../components/bh-app/bhApp.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const ABOUT_WORDS = [
  { text: 'The', accent: false },
  { text: 'Brainhunter App', accent: true },
  {
    text: 'is an AI-powered job search and recruitment platform designed to connect talented professionals with leading employers. It simplifies the hiring process by providing smart job recommendations, seamless application tracking, and advanced tools for both job seekers and recruiters.',
    accent: false,
  },
]

const PlayStoreIcon = () => (
  <svg width="21" height="21" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M389.6 298.3L168.9 77L449.7 238.2L389.6 298.3zM111.3 64C98.3 70.8 89.6 83.2 89.6 99.3L89.6 540.6C89.6 556.7 98.3 569.1 111.3 575.9L367.9 319.9L111.3 64zM536.5 289.6L477.6 255.5L411.9 320L477.6 384.5L537.7 350.4C555.7 336.1 555.7 303.9 536.5 289.6zM168.9 563L449.7 401.8L389.6 341.7L168.9 563z" />
  </svg>
)

const AppleStoreIcon = () => (
  <svg width="22" height="22" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M447.1 332.7C446.9 296 463.5 268.3 497.1 247.9C478.3 221 449.9 206.2 412.4 203.3C376.9 200.5 338.1 224 323.9 224C308.9 224 274.5 204.3 247.5 204.3C191.7 205.2 132.4 248.8 132.4 337.5C132.4 363.7 137.2 390.8 146.8 418.7C159.6 455.4 205.8 545.4 254 543.9C279.2 543.3 297 526 329.8 526C361.6 526 378.1 543.9 406.2 543.9C454.8 543.2 496.6 461.4 508.8 424.6C443.6 393.9 447.1 334.6 447.1 332.7zM390.5 168.5C417.8 136.1 415.3 106.6 414.5 96C390.4 97.4 362.5 112.4 346.6 130.9C329.1 150.7 318.8 175.2 321 202.8C347.1 204.8 370.9 191.4 390.5 168.5z" />
  </svg>
)

function GlassStoreButton({ href, className, sublabel, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <span className="bh-gbtn-icon">{icon}</span>
      <span className="bh-gbtn-copy">
        <small>{sublabel}</small>
        <strong>{label}</strong>
      </span>
    </a>
  )
}

export default function BHApp() {
  const pageRef = useRef(null)
  const heroRef = useRef(null)
  const heroNavyBgRef = useRef(null)
  const heroContentRef = useRef(null)
  const rotWordRef = useRef(null)
  const phonePosRef = useRef(null)
  const phoneScaleRef = useRef(null)
  const heroGlowRef = useRef(null)
  const aboutSecRef = useRef(null)
  const seekSecRef = useRef(null)
  const seekBgRef = useRef(null)
  const seekLeftInnerRef = useRef(null)
  const ctaFanStageRef = useRef(null)
  const fanCenterRef = useRef(null)
  const fanLeftRef = useRef(null)
  const fanRightRef = useRef(null)
  const wordTlRef = useRef(null)
  const heroInvisibleRef = useRef(false)

  // Hero rotating word GSAP loop (Discover / Verify / Hire), paused when tab is hidden or copy invisible
  useEffect(() => {
    const wordEl = rotWordRef.current
    if (!wordEl || typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      wordEl.textContent = ROTATING_WORDS[0]
      return
    }

    let idx = 0
    wordEl.textContent = ROTATING_WORDS[0]

    const wordTl = gsap.timeline({ repeat: -1 })
    wordTlRef.current = wordTl
    wordTl
      .fromTo(
        wordEl,
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }
      )
      .to({}, { duration: 1.7 })
      .to(wordEl, { yPercent: -60, opacity: 0, duration: 0.34, ease: 'power2.in' })
      .to({}, {
        duration: 0.06,
        onComplete: () => {
          idx = (idx + 1) % ROTATING_WORDS.length
          wordEl.textContent = ROTATING_WORDS[idx]
        },
      })

    const onVis = () => {
      if (document.hidden || heroInvisibleRef.current) wordTl.pause()
      else wordTl.resume()
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      document.removeEventListener('visibilitychange', onVis)
      wordTl.kill()
      wordTlRef.current = null
    }
  }, [])

  // Coordinated scroll choreography scoped via gsap.context()
  useEffect(() => {
    const root = pageRef.current
    if (!root || typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.bh-scrub-word', { opacity: 1 })
        return
      }

      // About Brainhunter progressive word-by-word reveal (scroll-scrubbed, finishes fully to dark navy)
      const aboutWords = gsap.utils.toArray('.bh-scrub-word')
      if (aboutWords.length && aboutSecRef.current) {
        gsap.to(aboutWords, {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: aboutSecRef.current,
            start: 'top 82%',
            end: 'center 48%',
            scrub: 0.45,
          },
        })
      }

      // Job Seeker Features scroll-driven rounded panel reveal (never transforms sticky ancestor)
      if (seekSecRef.current && seekBgRef.current && seekLeftInnerRef.current) {
        const seekFirstItem = seekSecRef.current.querySelector('.bh-seeker-item')
        gsap.set(seekBgRef.current, {
          y: 52,
          scaleX: 0.935,
          opacity: 0.85,
          transformOrigin: '50% 0%',
        })
        gsap.set(seekLeftInnerRef.current, { y: 42, opacity: 0.15 })
        if (seekFirstItem) gsap.set(seekFirstItem, { y: 48, opacity: 0.15 })

        const seekTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: seekSecRef.current,
            start: 'top 96%',
            end: 'top 18%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        })

        seekTl
          .to(seekBgRef.current, { y: 0, scaleX: 1, opacity: 1, duration: 1 }, 0)
          .to(seekLeftInnerRef.current, { y: 0, opacity: 1, duration: 0.85 }, 0.1)
        if (seekFirstItem) {
          seekTl.to(seekFirstItem, { y: 0, opacity: 1, duration: 0.9 }, 0.1)
        }
      }

      // Sequential Three-Phone Reveal (center rises upright first -> large ~27vw fan +/-18deg)
      if (ctaFanStageRef.current && fanCenterRef.current && fanLeftRef.current && fanRightRef.current) {
        const isSmallMob = window.innerWidth < 768
        gsap.set(fanCenterRef.current, { y: isSmallMob ? 240 : 420, opacity: 0.15, transformOrigin: '50% 25%' })
        gsap.set(fanLeftRef.current, { x: 0, y: isSmallMob ? 280 : 460, rotation: 0, scale: 0.94, opacity: 0, transformOrigin: '50% 25%' })
        gsap.set(fanRightRef.current, { x: 0, y: isSmallMob ? 280 : 460, rotation: 0, scale: 0.94, opacity: 0, transformOrigin: '50% 25%' })

        const fanTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: ctaFanStageRef.current,
            start: 'top 92%',
            end: () => (window.innerWidth < 768 ? 'top 52%' : 'center 42%'),
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        const fanSpreadX = () =>
          window.innerWidth < 768
            ? Math.round(Math.min(112, window.innerWidth * 0.24))
            : Math.round(window.innerWidth * 0.215)
        const centerEndY = () => (window.innerWidth < 768 ? 10 : 14)
        const sideEndY = () => (window.innerWidth < 768 ? 44 : Math.round(Math.min(125, window.innerWidth * 0.068)))

        fanTl
          // Stage 1: Large center phone rises upright prominently first
          .to(fanCenterRef.current, { y: () => centerEndY(), opacity: 1, duration: 0.52 }, 0)
          // Stage 2 & 3: Large side phones appear behind center, spread outward & tilt +/-18deg
          .to(
            fanLeftRef.current,
            { x: () => -fanSpreadX(), y: () => sideEndY(), rotation: -18, opacity: 1, duration: 0.54 },
            0.36
          )
          .to(
            fanRightRef.current,
            { x: () => fanSpreadX(), y: () => sideEndY(), rotation: 18, opacity: 1, duration: 0.54 },
            0.40
          )
          .to({}, { duration: 0.06 }, 0.94)
      }

      const mm = gsap.matchMedia()

      // Desktop pinned navy-to-white hero showcase (>= 768px)
      mm.add('(min-width: 768px)', () => {
        const navEl = document.querySelector('header.nav')
        let cached = null

        const measureHeroMetrics = () => {
          const vh = window.innerHeight
          const navH = navEl ? navEl.offsetHeight : 66
          const phoneH = phoneScaleRef.current ? phoneScaleRef.current.offsetHeight : Math.round(vh * 1.02)
          const startY = Math.round(vh - phoneH * 0.20)
          const availH = Math.max(420, vh - navH)
          const targetCenterY = Math.round(navH + availH * 0.5)
          const endY = Math.round(targetCenterY - phoneH / 2)
          const maxAllowedH = Math.min(vh * 0.67, availH - 56)
          const finalScale = Number(Math.min(0.68, Math.max(0.52, maxAllowedH / phoneH)).toFixed(3))

          cached = {
            heroTravelY: -Math.round(vh * 0.28),
            swooshTravelY: -Math.round(vh * 0.26),
            startY,
            endY,
            finalScale,
            glowStartY: Math.round(startY + 32),
            glowEndY: targetCenterY,
          }
          return cached
        }

        const m = () => cached || measureHeroMetrics()
        measureHeroMetrics()

        gsap.set(phonePosRef.current, {
          xPercent: -50,
          y: () => m().startY,
        })
        gsap.set(phoneScaleRef.current, {
          scale: 1,
          transformOrigin: '50% 50%',
        })
        gsap.set(heroGlowRef.current, {
          y: () => m().glowStartY,
          scale: 0.92,
          opacity: 0.45,
          transformOrigin: '50% 50%',
        })
        gsap.set(heroNavyBgRef.current, { opacity: 1 })

        const heroTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * 2.85)}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => measureHeroMetrics(),
            onUpdate: (self) => {
              const p = self.progress

              const invisible = p > 0.34
              if (invisible !== heroInvisibleRef.current) {
                heroInvisibleRef.current = invisible
                if (heroContentRef.current) {
                  heroContentRef.current.style.pointerEvents = invisible ? 'none' : 'auto'
                }
                if (wordTlRef.current) {
                  if (invisible) wordTlRef.current.pause()
                  else if (!document.hidden) wordTlRef.current.resume()
                }
              }
            },
            onLeaveBack: () => {
              heroInvisibleRef.current = false
              if (heroContentRef.current) heroContentRef.current.style.pointerEvents = 'auto'
              if (wordTlRef.current && !document.hidden) wordTlRef.current.resume()
            },
          },
        })

        heroTl
          // 1) White hero text rises beneath glass navbar & fades cleanly BEFORE navy clears
          .to(heroContentRef.current, { y: () => m().heroTravelY, duration: 0.34 }, 0)
          .to(heroContentRef.current, { opacity: 0, duration: 0.22 }, 0.09)
          // 2) Curved swooshes drift upward & fade out smoothly
          .to('.bh-swoosh-1', { y: () => m().swooshTravelY, opacity: 0, duration: 0.40 }, 0)
          .to('.bh-swoosh-2', { y: () => Math.round(m().swooshTravelY * 0.72), opacity: 0, duration: 0.36 }, 0)
          // 3) Crisp navy-to-white background crossfade cleanly completed by 0.50
          .to(heroNavyBgRef.current, { opacity: 0, duration: 0.20 }, 0.30)
          // 4) Simultaneous vertical rise + zoom-out scale to complete centered phone
          .to(phonePosRef.current, { y: () => m().endY, duration: 0.78 }, 0)
          .to(phoneScaleRef.current, { scale: () => m().finalScale, duration: 0.72 }, 0.06)
          // 5) Localized radial orange glow tracks phone into crisp pure-white halo
          .to(
            heroGlowRef.current,
            {
              y: () => m().glowEndY,
              scale: 1.06,
              opacity: 0.88,
              duration: 0.78,
            },
            0
          )
          // 6) Hold complete uncropped phone on pure white for final ~20% before releasing pin
          .to({}, { duration: 0.22 }, 0.78)
      })

      // Mobile (< 768px): fade-up for hero phone, no pin
      mm.add('(max-width: 767px)', () => {
        gsap.from(phonePosRef.current, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      })
    }, pageRef)

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh())
    }

    return () => {
      cancelAnimationFrame(rafId)
      ctx.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="bh-page">
      {/* 1. NAVY-TO-WHITE PINNED HERO */}
      <section ref={heroRef} className="bh-hero" aria-labelledby="bh-hero-title">
        <div ref={heroNavyBgRef} className="bh-hero-navy-bg" aria-hidden="true" />
        <svg className="bh-swoosh-1" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bhHeroWave1" x1="15%" y1="0%" x2="65%" y2="100%">
              <stop offset="0%" stopColor="#1d4285" stopOpacity="0.46" />
              <stop offset="48%" stopColor="#ea6a12" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#091d40" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-80 0 H1520 V210 C1240 245 1010 340 720 435 C410 535 160 565 -80 545 Z"
            fill="url(#bhHeroWave1)"
          />
        </svg>
        <svg className="bh-swoosh-2" viewBox="0 0 1440 620" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="bhHeroWave2" x1="25%" y1="10%" x2="75%" y2="95%">
              <stop offset="0%" stopColor="#ff9a4d" stopOpacity="0.10" />
              <stop offset="45%" stopColor="#1b3f80" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#091d40" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-80 110 C220 35 540 105 880 230 C1150 328 1340 315 1520 265 V485 C1240 535 940 460 610 350 C310 250 110 265 -80 355 Z"
            fill="url(#bhHeroWave2)"
          />
        </svg>

        <div ref={heroContentRef} className="bh-hero-content">
          <h1 id="bh-hero-title" className="bh-h-title">
            <span className="bh-title-l1">Where Talent, Recruiters &amp; Employers Come Together</span>
            <span className="bh-title-l2">
              Connect.{' '}
              <span className="bh-rot-slot" aria-live="polite">
                <span className="bh-rot-sizer" aria-hidden="true">Discover</span>
                <span ref={rotWordRef} className="bh-rot-active">Discover</span>
              </span>{' '}
              talent—without limits.
            </span>
          </h1>

          <p className="bh-h-sub">
            Hire smarter and get hired faster with Brainhunter&apos;s AI-powered platform that connects real talent with real opportunities and ensures authentic identity verification.
          </p>

          <div className="bh-h-btns">
            <GlassStoreButton
              href={APP_STORE_URL}
              className="bh-glass-btn"
              sublabel="Available on"
              label="App Store"
              icon={<AppleStoreIcon />}
            />
            <GlassStoreButton
              href={PLAY_STORE_URL}
              className="bh-glass-btn"
              sublabel="Available on"
              label="Google Play"
              icon={<PlayStoreIcon />}
            />
          </div>

          <div className="bh-h-trust">
            <span className="bh-trust-dot" aria-hidden="true" />
            <span>Trusted by job seekers and employers across India</span>
          </div>
        </div>

        {/* Centered orange ambient glow + separate nested position & scale phone wrappers */}
        <div className="bh-hero-phone-stage">
          <div ref={heroGlowRef} className="bh-hero-glow" aria-hidden="true" />

          <div ref={phonePosRef} className="hero-phone-position">
            <div ref={phoneScaleRef} className="hero-phone-scale">
              <IPhoneMockup className="bh-hero-device">
                <img
                  src="/assets/home-screen-bh-app.jpg"
                  alt="Brainhunter App Home Screen"
                  width={1080}
                  height={2264}
                  decoding="async"
                  onLoad={() => ScrollTrigger.refresh()}
                  className="bh-phone-shot"
                />
              </IPhoneMockup>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT BRAINHUNTER (Pure white editorial word-by-word reveal) */}
      <section ref={aboutSecRef} className="bh-sec bh-what-sec" aria-label="About Brainhunter App">
        <div className="container">
          <div className="bh-what-inner">
            <p className="bh-what-para">
              {ABOUT_WORDS.flatMap((seg, si) =>
                seg.text.split(' ').map((word, wi) => (
                  <span
                    key={`${si}-${wi}`}
                    className={`bh-scrub-word${seg.accent ? ' is-accent' : ''}`}
                  >
                    {word}&nbsp;
                  </span>
                ))
              )}
            </p>
            <Link to="/about" className="bh-pill-btn">
              <span>Who we are</span>
              <span className="bh-pill-circle" aria-hidden="true"><ArrowUpRight size={17} /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE JOB CATEGORIES (White + peach swoosh + macOS dock) */}
      <CategoryDock />

      {/* 4. KEY FEATURES FOR EMPLOYERS (Dark navy + orange arc + freestanding 3D illustrations) */}
      <EmployersArc />

      {/* 5. KEY FEATURES FOR JOB SEEKERS (Scroll-driven rounded panel reveal -> sticky left) */}
      <section ref={seekSecRef} className="bh-sec bh-seek-sec" aria-labelledby="bh-seek-heading">
        <div ref={seekBgRef} className="bh-seek-bg" aria-hidden="true" />
        <div className="container bh-seek-grid">
          <div className="bh-seek-left">
            <div ref={seekLeftInnerRef} className="bh-seek-left-inner">
              <h2 id="bh-seek-heading" className="bh-h2">
                Key Features for <em>Job Seekers</em>
              </h2>
              <p>Find verified jobs, build your CV and track every application in one app.</p>
            </div>
          </div>
          <div className="bh-seek-list">
            {SEEKER_FEATURES.map((item) => (
              <article key={item.title} className="bh-seeker-item">
                <img
                  className="bh-seek-illust"
                  src={item.icon}
                  alt={item.title}
                  width={120}
                  height={120}
                  loading="lazy"
                />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EVERYTHING YOU NEED IN ONE PLACE (White, heading outside pin, left progress track) */}
      <OnePlaceSteps />

      {/* 7. FAQ (White background, peach accordion rows) */}
      <FaqSection />

      {/* 8. FINAL CTA + OVERSIZED THREE-PHONE FAN (Reference Image 2) */}
      <section className="bh-cta-sec" aria-labelledby="bh-cta-heading">
        <div className="bh-cta-phone-glow" aria-hidden="true" />
        <div className="bh-cta-floats" aria-hidden="true">
          {CTA_FLOAT_ICONS.map((f) => (
            <div key={f.label} className={`bh-cta-ficon ${f.pos}`}>
              <img src={f.icon} alt="" width={72} height={72} loading="lazy" />
            </div>
          ))}
        </div>

        <div className="container c bh-cta-head-wrap">
          <h2 id="bh-cta-heading" className="bh-h2 bh-cta-title">
            Start Hiring Smarter with <em>BRAINHUNTER</em>
          </h2>
          <p className="bh-cta-sub">
            Experience the future of hiring with the Brainhunter App—AI-driven job discovery, secure candidate verification, smart matching, and seamless recruitment in one platform.
          </p>
          <div className="bh-cta-btns">
            <GlassStoreButton
              href={APP_STORE_URL}
              className="bh-glass-btn"
              sublabel="Available on"
              label="App Store"
              icon={<AppleStoreIcon />}
            />
            <GlassStoreButton
              href={PLAY_STORE_URL}
              className="bh-glass-btn"
              sublabel="Available on"
              label="Google Play"
              icon={<PlayStoreIcon />}
            />
          </div>
        </div>

        <div className="bh-fan-clip">
          <div ref={ctaFanStageRef} className="bh-fan-stage">
            <div ref={fanLeftRef} className="bh-fan-phone bh-fan-left">
              <IPhoneMockup className="bh-cta-phone">
                <AppJobsPreviewScreen />
              </IPhoneMockup>
            </div>
            <div ref={fanCenterRef} className="bh-fan-phone bh-fan-center">
              <IPhoneMockup className="bh-cta-phone">
                <AppWelcomeScreen />
              </IPhoneMockup>
            </div>
            <div ref={fanRightRef} className="bh-fan-phone bh-fan-right">
              <IPhoneMockup className="bh-cta-phone">
                <AppTrackerPreviewScreen />
              </IPhoneMockup>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
