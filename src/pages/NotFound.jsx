import { Link, useLocation } from 'react-router-dom'
import { Compass, Briefcase, Smartphone, Mail } from 'lucide-react'
import CircularCtaButton from '../components/common/CircularCtaButton.jsx'
import './notFound.css'

const QUICK_DESTINATIONS = [
  { label: 'Home', desc: 'Return to homepage', to: '/', icon: Compass },
  { label: 'Services', desc: 'IT & non-IT staffing', to: '/services', icon: Briefcase },
  { label: 'BH App', desc: 'Download mobile app', to: '/bh-app', icon: Smartphone },
  { label: 'Contact Us', desc: 'Reach our Mumbai team', to: '/contact', icon: Mail },
]

export default function NotFound() {
  const { pathname } = useLocation()
  const showPath = pathname && pathname !== '/404'

  return (
    <section className="bh-nf-sec" aria-labelledby="bh-nf-heading">
      <div className="bh-nf-glow" aria-hidden="true" />
      <div className="bh-nf-glow is-secondary" aria-hidden="true" />

      <div className="container bh-nf-wrap">
        <span className="bh-nf-badge">Error 404</span>

        <div className="bh-nf-code" aria-hidden="true">
          <span>4</span>
          <em>0</em>
          <span>4</span>
        </div>

        <h1 id="bh-nf-heading" className="bh-nf-title">
          Page <em>Not Found</em>
        </h1>

        <p className="bh-nf-desc">
          The page you are looking for doesn&apos;t exist, may have been moved, or the URL might be entered incorrectly.
        </p>

        {showPath && (
          <p className="bh-nf-path" aria-label="Requested URL path">
            Requested path: <code>{pathname}</code>
          </p>
        )}

        <div className="bh-nf-actions">
          <CircularCtaButton to="/" size="lg">
            Back to Home
          </CircularCtaButton>
          <Link to="/contact" className="bh-nf-sec-btn">
            Report an Issue
          </Link>
        </div>

        <div className="bh-nf-links" aria-label="Helpful pages">
          {QUICK_DESTINATIONS.map((item) => {
            const IconCmp = item.icon
            return (
              <Link key={item.to} to={item.to} className="bh-nf-card">
                <span className="bh-nf-card-ico" aria-hidden="true">
                  <IconCmp size={18} />
                </span>
                <span className="bh-nf-card-copy">
                  <strong>{item.label}</strong>
                  <small>{item.desc}</small>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
