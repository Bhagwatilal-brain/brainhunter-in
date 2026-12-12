import { Tag, Card } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { services } from '../../data/content.js'

export default function CoreServices() {
  return (
    <section className="sec navy"><div className="container">
      <div className="c">
        <Reveal variant="up"><Tag dark>What We Do</Tag></Reveal>
        <SplitWords as="h2" className="h2 c wh" lines={[[['Our Core ', false], ['Services', true]]]} />
      </div>
      <div className="grid3 white-cards">{services.map(([i, t, d], idx) => (
        <Reveal key={t} variant="up" delay={idx * 70} className="rv-card"><Card icon={i} title={t} text={d} /></Reveal>
      ))}</div>
    </div></section>
  )
}
