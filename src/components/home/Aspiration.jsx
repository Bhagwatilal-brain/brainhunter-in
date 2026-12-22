import { CheckCircle2, Rocket, Target } from 'lucide-react'
import { Card } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { aspiration } from '../../data/content.js'

const goals = [
  'Become the #1 AI-powered HR consultancy in Asia',
  'Expand services to 10+ countries by 2026',
  'Build long-term partnerships with 500+ companies',
  'Pioneer deepfake detection in recruitment',
]

export default function Aspiration({ showIntro = true, showCards = true, light = false }) {
  return (
    <section className={'sec' + (light ? ' light' : '') + (showIntro && !showCards ? ' asp-sec' : '')}>
      {showIntro && (
        <div className="container two asp-intro">
          <div>
            <Reveal variant="up"><span className="eyebrow">What Drives Us</span></Reveal>
            <SplitWords as="h2" className="h2 plain asp-title" lines={[[['Our ', false], ['Aspiration', true]]]} />
            <Reveal variant="blur" delay={100}><p className="muted">We aspire to become Asia&apos;s most trusted AI-powered HR consultancy, redefining how organizations hire, verify, and retain top talent.</p></Reveal>
            <Reveal variant="blur" delay={160}><p className="muted">With 21+ years of expertise, we combine human insight with advanced AI to deliver smarter, faster, and more secure hiring solutions across India, UAE and the GCC region.</p></Reveal>
            <Reveal variant="up" delay={220}><ul className="checks one asp-checks">{goals.map(g => <li key={g}><CheckCircle2 size={17} />{g}</li>)}</ul></Reveal>
          </div>
          <Reveal variant="clip" delay={140} className="aimg asp-media"><img src="/assets/aspiration.webp" alt="Our Aspiration" />
            <div className="goal"><Rocket size={20} /><div><b>2026 Goal</b><small>3K+ Placements</small></div></div>
            <div className="mission"><span className="m-ico"><Target size={22} /></span><div><b>Our Mission</b><small>Empowering businesses with AI-driven HR solutions</small></div></div>
          </Reveal>
        </div>
      )}
      {showCards && <div className="container grid3 outline asp-cards">{aspiration.map(([i, t, d], idx) => (
        <Reveal key={t} variant="up" delay={idx * 85} className="rv-card"><Card icon={i} title={t} text={d} /></Reveal>
      ))}</div>}
    </section>
  )
}
