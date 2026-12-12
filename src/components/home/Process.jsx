import { ArrowRight } from 'lucide-react'
import { Cta } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { process } from '../../data/content.js'

export default function Process() {
  return (
    <section className="sec proc-sec"><div className="container c">
      <Reveal variant="up"><span className="eyebrow">How It Works</span></Reveal>
      <SplitWords as="h2" className="h2 c plain proc-title" lines={[[['Our Streamlined', false]], [['Recruitment Process', true]]]} />
      <Reveal variant="blur" delay={120}><p className="muted">A simple, efficient 4-step process to connect you with the right talent</p></Reveal>
      <div className="grid4 proc-grid">{process.map(([t, d], i) => (
        <Reveal key={t} variant="up" delay={i * 90} className="rv-card">
          <div className="step"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p>{i < 3 && <span className="arr"><ArrowRight size={13} /></span>}</div>
        </Reveal>
      ))}</div>
      <Reveal variant="up" delay={320}><Cta to="/contact">Start Hiring Today</Cta></Reveal>
    </div></section>
  )
}
