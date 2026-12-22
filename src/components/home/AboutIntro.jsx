import { CheckCircle2 } from 'lucide-react'
import { Cta } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'

const points = ['Direct Hire (FTE)', 'Contract Staffing', 'Contract to Hire', 'AI-driven acquisition', 'Corporation to Corporation hiring']

export default function AboutIntro() {
  return (
    <section className="sec"><div className="container two">
      <Reveal variant="clip" className="aimg">
        <img src="/assets/about-team.webp" alt="Team meeting" />
        <div className="quote"><i>“We love working with Brainhunter – immense satisfaction…”</i>
          <div className="who"><span className="av">JB</span><div><b>Jay Bhanushali</b><small>Mumbai, MH</small></div></div><div className="stars">★★★★★</div></div>
        <div className="blob" />
      </Reveal>
      <div>
        <Reveal variant="up"><span className="eyebrow">About Us</span></Reveal>
        <SplitWords as="h2" className="about-title" lines={[[["We're Brainhunter", false]], [['AI-Powered HR', true], [' Consultancy', false]]]} />
        <Reveal variant="up" delay={120}><div className="big"><b>21+</b><small>Years Working with Brainhunter gives you peace of mind knowing that your HR operations are handled efficiently.</small></div></Reveal>
        <Reveal variant="blur" delay={180}><p className="muted">Brainhunter is a full-service HR and recruitment solutions company with over 21+ years of industry expertise. We provide smart and reliable hiring solutions including Direct Hire (FTE), Contract Staffing, C2C, and Contract-to-Hire services across India, UAE, Oman, and the GCC region.</p></Reveal>
        <Reveal variant="up" delay={240}><ul className="checks">{points.map(t => <li key={t}><CheckCircle2 size={16} />{t}</li>)}</ul></Reveal>
        <Reveal variant="up" delay={300}><Cta to="/about">Know More</Cta></Reveal>
      </div>
    </div></section>
  )
}
