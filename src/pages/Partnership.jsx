import { CheckCircle2, Globe, ShieldCheck } from 'lucide-react'
import { Card, Tag } from '../components/common/Bits.jsx'
import Icon from '../components/common/Icon.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import EnquiryForm from '../components/common/EnquiryForm.jsx'
import { technicalServices, partnerBenefits } from '../data/content.js'

const regions = ['India', 'UAE', 'GCC Region']
const models = [
  ['Direct Hire (FTE)', 'Permanent employee recruitment'],
  ['Contract Staffing', 'Flexible outsourcing solutions'],
  ['Contract to Hire', 'Try before you hire'],
]

export default function Partnership() {
  return (<>
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark><ShieldCheck size={13} /> Hiring Partnership</Tag></Reveal>
      <SplitWords immediate lines={[[['Become a', false]], [['Hiring Partner', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>Partner with Brainhunter to access top talent across India, UAE, Oman &amp; GCC Region. We provide technical interviews and AI-powered fraud detection.</p></Reveal>
    </div></section>
    <section className="sec"><div className="container c">
      <Reveal variant="up"><span className="eyebrow">Technical Services</span></Reveal>
      <SplitWords as="h2" className="h2 c plain app-title" lines={[[['We Conduct ', false], ['Technical Round Interviews', true]]]} />
      <Reveal variant="blur" delay={100}><p className="muted">Let us handle the technical assessment while you focus on strategic hiring decisions</p></Reveal>
      <div className="grid3 tech-cards">{technicalServices.map(([icon, title, desc, tags], idx) => (
        <Reveal key={title} variant="up" delay={idx * 85} className="rv-card">
          <div className="tech-card">
            <span className="tech-ico"><Icon name={icon} size={22} /></span>
            <h3>{title}</h3>
            <p>{desc}</p>
            <div className="tech-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
        </Reveal>
      ))}</div>
    </div></section>
    <section className="sec"><div className="container c">
      <SplitWords as="h2" className="h2 c plain app-title" lines={[[['Partnership ', false], ['Benefits', true]]]} />
      <Reveal variant="blur" delay={100}><p className="muted">Discover why leading companies choose Brainhunter as their hiring partner</p></Reveal>
      <div className="grid3 outline left app-cards">{partnerBenefits.map(([i, t, d], idx) => (
        <Reveal key={t} variant="up" delay={idx * 70} className="rv-card"><Card icon={i} title={t} text={d} /></Reveal>
      ))}</div>
    </div></section>
    <section className="sec light"><div className="container two">
      <Reveal variant="left">
        <h2 className="h2 plain partner-title">Our <em>Service Regions</em></h2>
        <p className="muted">With 21+ years of experience, we provide comprehensive staffing solutions across multiple regions.</p>
        <div className="region-grid">{regions.map(r => <div key={r} className="region-pill"><Globe size={18} />{r}</div>)}</div>
      </Reveal>
      <Reveal variant="right" delay={120} className="models-card">
        <h3>Staffing Models</h3>
        <p className="muted">Choose the engagement model that fits your needs</p>
        <div className="models-list">{models.map(([t, d]) => (
          <div key={t} className="model-item"><CheckCircle2 size={18} /><div><b>{t}</b><small>{d}</small></div></div>
        ))}</div>
      </Reveal>
    </div></section>
    <section className="sec"><div className="container partner-form-wrap">
      <Reveal variant="up" className="c">
        <h2 className="h2 c plain app-title">Become a <em>Partner</em></h2>
        <p className="muted">Fill out the form below and our team will get in touch with you</p>
      </Reveal>
      <Reveal variant="up" delay={120}><EnquiryForm subject="Partnership Enquiry" buttonClass="btn btn-primary btn-rect" /></Reveal>
    </div></section>
  </>)
}
