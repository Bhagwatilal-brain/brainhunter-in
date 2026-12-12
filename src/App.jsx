import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import { ScrollProgress, useSpotlightHover } from './components/common/Motion.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import BHApp from './pages/BHApp.jsx'
import Partnership from './pages/Partnership.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  useSpotlightHover(mainRef)
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main key={pathname} ref={mainRef} className="page-enter">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/bh-app" element={<BHApp />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
