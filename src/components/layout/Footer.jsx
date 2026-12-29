import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { Reveal } from '../common/Motion.jsx'
import { socials } from '../../data/content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container fgrid">
        <Reveal variant="up" delay={0}>
          <span className="footer-logo"><img src="/assets/logo.jpg" alt="Brainhunter" height="34" /></span>
          <p>Brainhunter is a Human Resources organization powered by Artificial Intelligence, with over 21+ years of expertise. Serving India, UAE, Oman, &amp; GCC Region.</p>
        </Reveal>
        <Reveal variant="up" delay={70}><h4>Quick Links</h4>
          <Link to="/">Home</Link><Link to="/about">About Us</Link><Link to="/services">Services</Link><Link to="/partnership">Partnership</Link></Reveal>
        <Reveal variant="up" delay={140}><h4>Useful Links</h4>
          <Link to="/contact">Contact Us</Link><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms and Conditions</Link><a href="#disclaimer">Disclaimer</a></Reveal>
        <Reveal variant="up" delay={210}><h4>Get In Touch</h4>
          <p className="ci"><span><Phone size={15} /></span>+91 81044 49302</p>
          <p className="ci"><span><Mail size={15} /></span>career@brainhunter.in</p>
          <p className="ci"><span><MapPin size={15} /></span>14/15, Ostwal Garden, Beverly Park, Mira Road East, Mumbai, Mh 401107</p></Reveal>
      </div>
      <Reveal variant="up" delay={120} className="container fbottom">
        <span>© Copyright Brainhunter India Pvt. Ltd. 2026 All rights reserved</span>
        <span className="soc">{socials.map(([label, href]) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</span>
      </Reveal>
    </footer>
  )
}
