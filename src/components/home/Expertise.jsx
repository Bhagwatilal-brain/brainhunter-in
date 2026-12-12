import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Icon from '../common/Icon.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { itDomains } from '../../data/content.js'

export default function Expertise() {
  return (
    <section className="sec"><div className="container">
      <div className="split-head">
        <Reveal variant="left"><span className="eyebrow">Our Expertise</span><SplitWords as="h2" className="h2 plain exp-title" lines={[['Hire Experts in ', false], ['Advanced IT Domain', true]].map(x => [x])} /></Reveal>
        <Reveal variant="right" delay={120}><p className="muted">Connect with top-tier professionals across cutting-edge technology domains</p></Reveal>
      </div>
      <div className="grid3">{itDomains.map(([icon, title, desc], i) => (
        <Reveal key={title} variant="up" delay={i * 75} className="rv-card">
          <div className={'dom' + (i % 2 === 1 ? ' hl' : '')}>
            <div className="dom-top"><span className="dom-ico"><Icon name={icon} size={22} /></span><span className="dom-dot" /></div>
            <h3>{title}</h3>
            <p>{desc}</p>
            <Link to="/contact" className="dom-link">Hire Now <ArrowRight size={15} /></Link>
          </div>
        </Reveal>
      ))}</div>
    </div></section>
  )
}
