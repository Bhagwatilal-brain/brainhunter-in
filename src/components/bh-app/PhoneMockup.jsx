export function AppWelcomeScreen({ feedRef }) {
  return (
    <div ref={feedRef} className="bh-phone-feed">
      {/* Top half: real app welcome screen with floating circular photos */}
      <div className="bh-screen-welcome">
        <div className="bh-screen-topbar">
          <span className="bh-screen-brand">BRAINHUNTER</span>
          <span className="bh-screen-ai">✦ AI</span>
        </div>
        <div className="bh-circles-stage" aria-hidden="true">
          <div className="bh-cphoto bh-c1"><img src="/assets/about.png" alt="" /></div>
          <div className="bh-cphoto bh-c2"><img src="/assets/about-team.webp" alt="" /></div>
          <div className="bh-cphoto bh-c3"><img src="/assets/services-partner.webp" alt="" /></div>
          <div className="bh-cphoto bh-c4"><img src="/assets/aspiration.webp" alt="" /></div>
        </div>
        <div className="bh-welcome-copy">
          <h3>Finding your perfect<br />career path.</h3>
          <p>Discover your ideal career path with BHRecruitment! Connect with verified opportunities that match your skills.</p>
          <span className="bh-welcome-btn">Get Started</span>
        </div>
      </div>

      {/* Bottom half: scrolled feed / live jobs preview */}
      <div className="bh-screen-jobs">
        <div className="bh-jobs-head">
          <div>
            <small>Live AI Matches</small>
            <strong>Recommended Roles</strong>
          </div>
          <span className="bh-jobs-pill">GCC &amp; India</span>
        </div>
        <div className="bh-job-item">
          <span className="bh-job-tag">Verified · Full-Time</span>
          <b>Senior SAP S/4HANA Lead</b>
          <small>Dubai, UAE · 6–9 yrs · Hybrid</small>
        </div>
        <div className="bh-job-item">
          <span className="bh-job-tag">98% AI Match</span>
          <b>Full-Stack Python / React Engineer</b>
          <small>Mumbai / Bengaluru · Immediate</small>
        </div>
        <div className="bh-job-item">
          <span className="bh-job-tag">Verified · Contract</span>
          <b>Salesforce Solutions Architect</b>
          <small>Muscat, Oman · Enterprise</small>
        </div>
        <div className="bh-screen-shot-wrap">
          <img src="/assets/home-screen-bh-app.jpg" alt="Brainhunter App Feed" loading="lazy" />
        </div>
      </div>
    </div>
  )
}

export function IPhoneMockup({ children, className = '', screenClass = '', showStatus = true }) {
  return (
    <div className={`bh-device-wrap ${className}`}>
      <div className="bh-iphone">
        {/* Physical titanium Action + Volume buttons (left) & Power button (right) */}
        <span className="bh-hw-btn bh-hw-action" aria-hidden="true" />
        <span className="bh-hw-btn bh-hw-l1" aria-hidden="true" />
        <span className="bh-hw-btn bh-hw-l2" aria-hidden="true" />
        <span className="bh-hw-btn bh-hw-r1" aria-hidden="true" />

        <div className={`bh-iphone-screen ${screenClass}`}>
          {showStatus && (
            <div className="bh-iphone-status" aria-hidden="true">
              <span className="bh-status-time">9:41</span>
              <span className="bh-status-icons">
                <svg className="bh-sig-svg" viewBox="0 0 18 12" fill="currentColor">
                  <rect x="0" y="7.5" width="3" height="4.5" rx="0.8" />
                  <rect x="4.5" y="5" width="3" height="7" rx="0.8" />
                  <rect x="9" y="2.5" width="3" height="9.5" rx="0.8" />
                  <rect x="13.5" y="0" width="3" height="12" rx="0.8" />
                </svg>
                <svg className="bh-wifi-svg" viewBox="0 0 16 12" fill="none">
                  <path d="M1.2 4.2a10.4 10.4 0 0 1 13.6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M3.8 7a6.6 6.6 0 0 1 8.4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="8" cy="10.2" r="1.4" fill="currentColor" />
                </svg>
                <svg className="bh-bat-svg" viewBox="0 0 26 12" fill="none">
                  <rect x="0.75" y="0.75" width="21" height="10.5" rx="3" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.3" />
                  <rect x="2.4" y="2.3" width="16.8" height="7.4" rx="1.6" fill="currentColor" />
                  <path d="M23.4 4.1v3.8a1.4 1.4 0 0 0 0-3.8z" fill="currentColor" fillOpacity="0.5" />
                </svg>
              </span>
            </div>
          )}

          <div className="bh-island" aria-hidden="true">
            <span className="bh-island-speaker" />
            <span className="bh-island-cam" />
          </div>

          {children}

          <div className="bh-screen-sheen" aria-hidden="true" />
          <div className="bh-home-ind" aria-hidden="true" />
        </div>
      </div>
    </div>
  )
}

export const PhoneFrame = IPhoneMockup

export function AppJobsPreviewScreen() {
  return (
    <div className="bh-mini-screen">
      <div className="bh-jobs-head">
        <div>
          <small>AI Recommendations</small>
          <strong>Verified Jobs</strong>
        </div>
        <span className="bh-jobs-pill">UAE · India</span>
      </div>
      <div className="bh-job-item">
        <span className="bh-job-tag">98% AI Match</span>
        <b>Senior SAP S/4HANA Lead</b>
        <small>Dubai, UAE · 6–9 yrs · Hybrid</small>
      </div>
      <div className="bh-job-item">
        <span className="bh-job-tag">Verified · Remote</span>
        <b>Python Backend Architect</b>
        <small>Bengaluru · Immediate</small>
      </div>
      <div className="bh-job-item">
        <span className="bh-job-tag">Enterprise</span>
        <b>Salesforce Technical Lead</b>
        <small>Muscat, Oman · Full-Time</small>
      </div>
    </div>
  )
}

export function AppTrackerPreviewScreen() {
  return (
    <div className="bh-mini-screen bh-mini-tracker">
      <div className="bh-jobs-head">
        <div>
          <small>Application Status</small>
          <strong>Live Tracker</strong>
        </div>
        <span className="bh-jobs-pill">ID Verified</span>
      </div>
      <div className="bh-mini-card">
        <img src="/assets-bh-opt/3D Clipboard Progress Tracker Icon.webp" alt="" />
        <div>
          <b>Interview Shortlisted</b>
          <small>Deepfake-safe AI verification passed</small>
        </div>
      </div>
      <div className="bh-mini-steps">
        <div className="is-done"><span />Applied &amp; CV Scored</div>
        <div className="is-done"><span />Identity Verified</div>
        <div className="is-now"><span />Video Round Scheduled</div>
      </div>
    </div>
  )
}
