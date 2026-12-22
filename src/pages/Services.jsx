import { Card, Tag } from '../components/common/Bits.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import AppointmentCta from '../components/home/AppointmentCta.jsx'
import { services } from '../data/content.js'

const partnerStats = [
  ['21+', 'Years Experience'],
  ['200+', 'Clients Worldwide'],
  ['150k+', 'Candidate Database'],
  ['4+', 'Regions Served'],
]

export default function Services() {
  return (<>
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark>Our Services</Tag></Reveal>
      <SplitWords immediate lines={[[['Comprehensive', false]], [['HR Solutions', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>End-to-end HR services across India, UAE &amp; GCC Region</p></Reveal>
    </div></section>
    <section className="sec"><div className="container grid3 outline svc-cards">{services.map(([i, t, d], idx) => (
      <Reveal key={t} variant="up" delay={idx * 70} className="rv-card"><Card icon={i} title={idx === 0 ? 'Permanent Recruitment' : t} text={d} /></Reveal>
    ))}</div></section>
    <section className="sec navy svc-partner"><div className="container two">
      <div>
        <Reveal variant="up"><span className="eyebrow">Why Choose Us</span></Reveal>
        <SplitWords as="h2" className="h2 wh svc-partner-title" lines={[[['Why Partner with ', false], ['Brainhunter?', true]]]} />
        <div className="svc-stats">{partnerStats.map(([n, l], idx) => (
          <Reveal key={l} variant="scale" delay={idx * 75}><b>{n}</b><small>{l}</small></Reveal>
        ))}</div>
      </div>
      <Reveal variant="clip" delay={140} className="aimg svc-media">
        <img src="/assets/services-partner.webp" alt="Partner with Brainhunter" />
        <div className="svc-badge"><b>24/7</b><small>Support Available</small></div>
      </Reveal>
    </div></section>
    <AppointmentCta boxed />
  </>)
}
