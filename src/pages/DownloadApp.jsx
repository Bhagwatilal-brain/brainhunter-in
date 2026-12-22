import { useEffect, useRef, useState } from 'react'
import { APP_DOWNLOAD_URLS } from '../config/appLinks.js'
import { resolveAppDownloadTarget } from '../utils/osRedirect.js'
import { IPhoneMockup } from '../components/bh-app/PhoneMockup.jsx'
import AppDownloadQr from '../components/common/AppDownloadQr.jsx'
import '../components/bh-app/bhApp.css'
import './downloadApp.css'

const AppleIcon = () => (
  <svg width="22" height="22" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M447.1 332.7C446.9 296 463.5 268.3 497.1 247.9C478.3 221 449.9 206.2 412.4 203.3C376.9 200.5 338.1 224 323.9 224C308.9 224 274.5 204.3 247.5 204.3C191.7 205.2 132.4 248.8 132.4 337.5C132.4 363.7 137.2 390.8 146.8 418.7C159.6 455.4 205.8 545.4 254 543.9C279.2 543.3 297 526 329.8 526C361.6 526 378.1 543.9 406.2 543.9C454.8 543.2 496.6 461.4 508.8 424.6C443.6 393.9 447.1 334.6 447.1 332.7zM390.5 168.5C417.8 136.1 415.3 106.6 414.5 96C390.4 97.4 362.5 112.4 346.6 130.9C329.1 150.7 318.8 175.2 321 202.8C347.1 204.8 370.9 191.4 390.5 168.5z" />
  </svg>
)

const PlayStoreIcon = () => (
  <svg width="21" height="21" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M389.6 298.3L168.9 77L449.7 238.2L389.6 298.3zM111.3 64C98.3 70.8 89.6 83.2 89.6 99.3L89.6 540.6C89.6 556.7 98.3 569.1 111.3 575.9L367.9 319.9L111.3 64zM536.5 289.6L477.6 255.5L411.9 320L477.6 384.5L537.7 350.4C555.7 336.1 555.7 303.9 536.5 289.6zM168.9 563L449.7 401.8L389.6 341.7L168.9 563z" />
  </svg>
)

export default function DownloadApp() {
  const [resolution, setResolution] = useState(() => ({
    os: 'unknown',
    store: null,
    storeName: null,
    targetUrl: null,
    shouldRedirect: false,
    resolved: false,
  }))
  const redirectedRef = useRef(false)
  const bfcacheRestoredRef = useRef(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const next = resolveAppDownloadTarget()
    setResolution({ ...next, resolved: true })

    // Prevent bfcache back-navigation redirect loops
    const onPageShow = (event) => {
      if (event.persisted) {
        bfcacheRestoredRef.current = true
        if (window.__bhDlPreRedirect) {
          window.clearTimeout(window.__bhDlPreRedirect)
          window.__bhDlPreRedirect = 0
        }
      }
    }
    window.addEventListener('pageshow', onPageShow)

    let timer = 0
    if (
      next.shouldRedirect &&
      next.targetUrl &&
      !redirectedRef.current &&
      !bfcacheRestoredRef.current &&
      !window.__bhDlPreRedirect
    ) {
      redirectedRef.current = true
      timer = window.setTimeout(() => {
        if (!bfcacheRestoredRef.current) {
          window.location.replace(next.targetUrl)
        }
      }, 200)
    }

    return () => {
      window.removeEventListener('pageshow', onPageShow)
      if (timer) window.clearTimeout(timer)
    }
  }, [])

  const isRedirectingMobile = resolution.shouldRedirect

  return (
    <section className="bh-dl-sec" aria-labelledby="bh-dl-heading">
      <div className="bh-dl-glow" aria-hidden="true" />
      <div className="bh-dl-glow is-secondary" aria-hidden="true" />

      <div className="container bh-dl-grid">
        <div className="bh-dl-copy">
          <div className="bh-dl-brand">
            <img
              src="/assets/brainhunter-logo.png"
              alt="Brainhunter — Building teams and dreams"
              height="40"
              decoding="async"
            />
          </div>

          {isRedirectingMobile ? (
            <>
              <div className="bh-dl-status" role="status" aria-live="polite">
                <span className="bh-dl-spinner" aria-hidden="true" />
                <span>Redirecting to {resolution.storeName}...</span>
              </div>

              <h1 id="bh-dl-heading" className="bh-dl-title">
                Opening <em>Brainhunter</em>...
              </h1>

              <p className="bh-dl-lead">
                You are being redirected to the appropriate app store for your device.
              </p>

              <p className="bh-dl-hint">
                If automatic redirection does not work, please select your app store below.
              </p>
            </>
          ) : (
            <>
              <span className="bh-dl-badge">Brainhunter Recruitment App</span>

              <h1 id="bh-dl-heading" className="bh-dl-title">
                Your Career <em>Starts Here</em>
              </h1>

              <p className="bh-dl-lead">
                Download the Brainhunter App and take the next step in your professional journey.
              </p>
            </>
          )}

          <div className="bh-dl-actions">
            <a
              href={APP_DOWNLOAD_URLS.appStore}
              className={`bh-dl-store-btn${resolution.store === 'appStore' ? ' is-highlighted' : ''}`}
            >
              <span className="bh-dl-btn-icon">
                <AppleIcon />
              </span>
              <span className="bh-dl-btn-copy">
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>

            <a
              href={APP_DOWNLOAD_URLS.playStore}
              className={`bh-dl-store-btn${resolution.store === 'playStore' ? ' is-highlighted' : ''}`}
            >
              <span className="bh-dl-btn-icon">
                <PlayStoreIcon />
              </span>
              <span className="bh-dl-btn-copy">
                <small>Get it on</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>

          {!isRedirectingMobile && (
            <div className="bh-dl-qr-card">
              <div className="bh-dl-qr-box">
                <AppDownloadQr
                  url={APP_DOWNLOAD_URLS.universal}
                  size={128}
                  label="Scan QR code with Android or iOS camera to open https://brainhunter.in/download-app"
                />
              </div>
              <div className="bh-dl-qr-copy">
                <strong>Scan to install on mobile</strong>
                <p>
                  Works on both Android and iPhone cameras — automatically opens the right store for your device.
                </p>
                <span className="bh-dl-qr-url">brainhunter.in/download-app</span>
              </div>
            </div>
          )}
        </div>

        <div className="bh-dl-visual" aria-hidden="true">
          <div className="bh-dl-phone-frame">
            <IPhoneMockup className="bh-dl-device" showStatus={false}>
              <img
                src="/assets-bh-opt/BH_Welcome_Screen.webp"
                alt="Brainhunter App Welcome Screen"
                width={1080}
                height={2264}
                className="bh-phone-shot"
                decoding="async"
              />
            </IPhoneMockup>
          </div>
        </div>
      </div>
    </section>
  )
}
