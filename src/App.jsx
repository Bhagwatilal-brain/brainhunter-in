import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import { ScrollProgress, useSpotlightHover } from './components/common/Motion.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import BHApp from './pages/BHApp.jsx'
import DownloadApp from './pages/DownloadApp.jsx'
import Partnership from './pages/Partnership.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsAndConditions from './pages/TermsAndConditions.jsx'
import NotFound from './pages/NotFound.jsx'
import { SEO_ROUTE_MAP } from './data/seoRoutes.js'

const NOT_FOUND_META = {
  title: '404 - Page Not Found | Brainhunter',
  description:
    'The page you are looking for could not be found on Brainhunter. Explore our recruitment services, BH App, or contact our team.',
}

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  // Ignore mobile browser toolbar / address-bar height resizes during active touch scroll
  ScrollTrigger.config({ ignoreMobileResize: true })
}

export default function App() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const isCoarseTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      ('ontouchstart' in window && window.innerWidth < 1024)

    let lenis = null
    let tick = null

    // Keep native touch scrolling on mobile/tablet; apply Lenis smooth wheel strictly on non-touch desktop
    if (!isCoarseTouch) {
      lenis = new Lenis({ lerp: 0.08, smoothWheel: true })
      lenisRef.current = lenis
      window.__bhLenis = lenis
      lenis.on('scroll', ScrollTrigger.update)

      tick = (time) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    // Refresh ScrollTrigger ONLY on genuine horizontal width changes or orientation changes, never on mobile address-bar height changes
    let prevW = window.innerWidth
    let resizeTimer = 0
    const scheduleRefresh = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.sort()
        ScrollTrigger.refresh()
      }, 180)
    }

    const onResize = () => {
      const nextW = window.innerWidth
      if (Math.abs(nextW - prevW) > 2) {
        prevW = nextW
        scheduleRefresh()
      }
    }

    const onOrientationChange = () => {
      prevW = window.innerWidth
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        ScrollTrigger.sort()
        ScrollTrigger.refresh()
      }, 260)
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onOrientationChange, { passive: true })

    return () => {
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onOrientationChange)
      if (tick) gsap.ticker.remove(tick)
      if (lenis) lenis.destroy()
      lenisRef.current = null
      delete window.__bhLenis
    }
  }, [])

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const matchedRoute = SEO_ROUTE_MAP[cleanPath]
    const isNotFound = !matchedRoute
    const canonicalHref = `https://brainhunter.in${isNotFound ? '/404' : cleanPath}`
    const meta = matchedRoute || NOT_FOUND_META
    const robotsContent = isNotFound ? 'noindex, nofollow' : meta.robots
    document.title = meta.title

    let descTag = document.querySelector('meta[name="description"]')
    if (!descTag) {
      descTag = document.createElement('meta')
      descTag.setAttribute('name', 'description')
      document.head.appendChild(descTag)
    }
    descTag.setAttribute('content', meta.description)

    let robotsTag = document.querySelector('meta[name="robots"]')
    if (robotsContent) {
      if (!robotsTag) {
        robotsTag = document.createElement('meta')
        robotsTag.setAttribute('name', 'robots')
        document.head.appendChild(robotsTag)
      }
      robotsTag.setAttribute('content', robotsContent)
    } else if (robotsTag) {
      robotsTag.remove()
    }

    let link = document.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonicalHref)

    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(id)
  }, [pathname])

  useSpotlightHover(mainRef)
  return (
    <>
      {pathname !== '/bh-app' && pathname !== '/download-app' && <ScrollProgress />}
      <Navbar />
      <main key={pathname} ref={mainRef} className="page-enter">
        <Routes>
          <Route caseSensitive path="/" element={<Home />} />
          <Route caseSensitive path="/about" element={<About />} />
          <Route caseSensitive path="/services" element={<Services />} />
          <Route caseSensitive path="/bh-app" element={<BHApp />} />
          <Route caseSensitive path="/download-app" element={<DownloadApp />} />
          <Route caseSensitive path="/partnership" element={<Partnership />} />
          <Route caseSensitive path="/blog" element={<Blog />} />
          <Route caseSensitive path="/contact" element={<Contact />} />
          <Route caseSensitive path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route caseSensitive path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route caseSensitive path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
