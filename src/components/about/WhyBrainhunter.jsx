import Icon from '../common/Icon.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { whyBrainhunter } from '../../data/content.js'

export default function WhyBrainhunter() {
  return (
    <section className="sec light"><div className="container c">
      <Reveal variant="up"><span className="eyebrow">Why Brainhunter</span></Reveal>
      <SplitWords as="h2" className="h2 c plain why-title" lines={[[['What Sets Us ', false], ['Apart', true]]]} />
      <div className="grid4 why-grid">{whyBrainhunter.map(([icon, tone, title, text], idx) => (
        <Reveal key={title} variant="up" delay={idx * 85} className="rv-card">
          <div className="why-card">
            <span className={`why-ico why-${tone}`}><Icon name={icon} size={22} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </Reveal>
      ))}</div>
    </div></section>
  )
}
