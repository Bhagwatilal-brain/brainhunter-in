import { Smartphone, Download } from 'lucide-react'
import { Card, Tag } from '../components/common/Bits.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import { jobSeekerFeatures, employerFeatures, PLAY_STORE_URL, APP_STORE_URL } from '../data/content.js'

const PlayStoreIcon = () => (
  <svg width="20" height="20" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M389.6 298.3L168.9 77L449.7 238.2L389.6 298.3zM111.3 64C98.3 70.8 89.6 83.2 89.6 99.3L89.6 540.6C89.6 556.7 98.3 569.1 111.3 575.9L367.9 319.9L111.3 64zM536.5 289.6L477.6 255.5L411.9 320L477.6 384.5L537.7 350.4C555.7 336.1 555.7 303.9 536.5 289.6zM168.9 563L449.7 401.8L389.6 341.7L168.9 563z" />
  </svg>
)

const AppleStoreIcon = () => (
  <svg width="20" height="20" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true">
    <path d="M447.1 332.7C446.9 296 463.5 268.3 497.1 247.9C478.3 221 449.9 206.2 412.4 203.3C376.9 200.5 338.1 224 323.9 224C308.9 224 274.5 204.3 247.5 204.3C191.7 205.2 132.4 248.8 132.4 337.5C132.4 363.7 137.2 390.8 146.8 418.7C159.6 455.4 205.8 545.4 254 543.9C279.2 543.3 297 526 329.8 526C361.6 526 378.1 543.9 406.2 543.9C454.8 543.2 496.6 461.4 508.8 424.6C443.6 393.9 447.1 334.6 447.1 332.7zM390.5 168.5C417.8 136.1 415.3 106.6 414.5 96C390.4 97.4 362.5 112.4 346.6 130.9C329.1 150.7 318.8 175.2 321 202.8C347.1 204.8 370.9 191.4 390.5 168.5z" />
  </svg>
)

export default function BHApp() {
  return (<>
    <section className="hero app-hero"><div className="container hgrid">
      <div><Reveal variant="down" immediate delay={20}><Tag dark><Smartphone size={13} /> Brainhunter App</Tag></Reveal>
        <SplitWords immediate lines={[[['AI-Powered Hiring &', false]], [['Job Platform', true]]]} />
        <Reveal variant="blur" immediate delay={200}><p>Hire smarter and get hired faster with Brainhunter&apos;s AI-powered platform that connects real talent with real opportunities and ensures authentic identity verification.</p></Reveal>
        <Reveal variant="up" immediate delay={280}><div className="row"><a className="store" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"><PlayStoreIcon /><span><small>GET IT ON</small>Google Play</span></a><a className="store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><AppleStoreIcon /><span><small>Download on the</small>App Store</span></a></div></Reveal></div>
      <Reveal variant="scale" immediate delay={140} className="phone-mockup"><img src="/assets/mockup.png" alt="Brainhunter App Mockup" /></Reveal>
      {/* Temporary kept aside:
      <Reveal variant="scale" immediate delay={140} className="phone"><div className="screen"><img src="/assets/home-screen-bh-app.jpg" alt="Brainhunter App Screen" /></div></Reveal>
      */}
    </div></section>
    <section className="sec"><div className="container c app-intro">
      <SplitWords as="h2" className="h2 c plain app-title" lines={[[['What is the ', false], ['Brainhunter App?', true]]]} />
      <Reveal variant="blur" delay={120}><p className="muted">The Brainhunter App is an AI-powered job search and recruitment platform designed to connect talented professionals with leading employers. It simplifies the hiring process by providing smart job recommendations, seamless application tracking, and advanced tools for both job seekers and recruiters.</p></Reveal>
    </div></section>
    <section className="sec light"><div className="container c">
      <SplitWords as="h2" className="h2 c plain app-title" lines={[[['Key Features for ', false], ['Job Seekers', true]]]} />
      <div className="grid3 outline left app-cards">{jobSeekerFeatures.map(([i, t, d], idx) => (
        <Reveal key={t} variant="up" delay={idx * 70} className="rv-card"><Card icon={i} title={t} text={d} /></Reveal>
      ))}</div>
    </div></section>
    <section className="sec"><div className="container c">
      <SplitWords as="h2" className="h2 c plain app-title" lines={[[['Key Features for ', false], ['Employers', true]]]} />
      <div className="grid3 outline left app-cards">{employerFeatures.map(([i, t, d], idx) => (
        <Reveal key={t} variant="up" delay={idx * 70} className="rv-card"><Card icon={i} title={t} text={d} /></Reveal>
      ))}</div>
    </div></section>
    <section className="sec app-cta"><div className="container c">
      <Reveal variant="up"><h2>Start Hiring Smarter with Brainhunter</h2></Reveal>
      <Reveal variant="blur" delay={90}><p>Experience the future of hiring with the Brainhunter App—AI-driven job discovery, secure candidate verification, smart matching, and seamless recruitment in one platform.</p></Reveal>
      <Reveal variant="scale" delay={160}><div className="app-cta-btns">
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-navy"><Download size={16} /> Google Play</a>
        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-white-dark"><Download size={16} /> App Store</a>
      </div></Reveal>
    </div></section>
  </>)
}
