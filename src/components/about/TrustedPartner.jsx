import { CheckCircle2 } from 'lucide-react'
import { Reveal, SplitWords } from '../common/Motion.jsx'

const pts = [
  'AI-driven talent acquisition',
  'Enhanced workforce analytics',
  'Data-driven decision making',
  'Future-ready team building',
  'Global talent network',
  'Pan-India & GCC presence',
]

export default function TrustedPartner() {
  return (
    <section className="sec partner-sec"><div className="container two">
      <Reveal variant="clip" className="aimg partner-media">
        <img src="/assets/about-team.webp" alt="About Brainhunter" />
        <div className="exp-badge"><b>21+</b><small>Years of Excellence</small></div>
      </Reveal>
      <div>
        <SplitWords as="h2" className="h2 plain partner-title" lines={[[['Your Trusted Partner in', false]], [['AI-Powered HR Solutions', true]]]} />
        <Reveal variant="blur" delay={120}><p className="muted">Brainhunter helps companies find the right people — faster and smarter. With 21+ years of hands-on HR and recruitment experience, we support businesses at every stage of their hiring journey.</p></Reveal>
        <Reveal variant="blur" delay={180}><p className="muted">By using AI, machine learning, and data intelligence, we improve how talent is sourced, evaluated, and hired — especially for IT, IT-enabled services, and growing startups. Our approach blends technology with real human judgment to deliver practical, results-driven hiring solutions.</p></Reveal>
        <Reveal variant="up" delay={240}><ul className="checks partner-checks">{pts.map(t => <li key={t}><CheckCircle2 size={16} />{t}</li>)}</ul></Reveal>
      </div>
    </div></section>
  )
}
