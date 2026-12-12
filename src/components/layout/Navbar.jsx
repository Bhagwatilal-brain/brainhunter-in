import { NavLink, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronRight, Linkedin, Instagram, Facebook, Youtube } from 'lucide-react'
import { nav, PORTAL_URL, socials } from '../../data/content.js'

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const socialIcon = {
  LINKEDIN: <Linkedin size={15} />,
  INSTAGRAM: <Instagram size={15} />,
  FACEBOOK: <Facebook size={15} />,
  'X (TWITTER)': <XIcon />,
  YOUTUBE: <Youtube size={15} />,
}

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (<>
    <header className="nav">
      <div className="nav-in">
        <Link to="/" className="brand"><img src="/assets/logo.jpg" alt="Brainhunter" /></Link>
        <nav className="links">
          {nav.map(([t, to]) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}>{t}</NavLink>
          ))}
        </nav>
        <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-cta">Explore Job</a>
        <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </div>
    </header>
    <div className={open ? 'drawer-bg open' : 'drawer-bg'} onClick={() => setOpen(false)} aria-hidden="true" />
    <button className={open ? 'drawer-x open' : 'drawer-x'} onClick={() => setOpen(false)} aria-label="Close menu"><X size={24} /></button>
    <aside className={open ? 'drawer open' : 'drawer'} aria-label="Mobile navigation">
      <Link to="/" className="brand drawer-brand" onClick={() => setOpen(false)}><img src="/assets/logo.jpg" alt="Brainhunter" /></Link>
      <nav className="drawer-links">
        {nav.map(([t, to]) => (
          <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
            className={({ isActive }) => (isActive ? 'active' : '')}>
            <span>{t}</span>
            <span className="drawer-chev"><ChevronRight size={14} /></span>
          </NavLink>
        ))}
      </nav>
      <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary drawer-cta" onClick={() => setOpen(false)}>Explore Job</a>
      <div className="drawer-soc">
        {socials.map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{socialIcon[label]}</a>
        ))}
      </div>
    </aside>
  </>)
}
