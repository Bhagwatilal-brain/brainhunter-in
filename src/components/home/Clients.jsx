import { Tag } from '../common/Bits.jsx'
import { Reveal } from '../common/Motion.jsx'
import { clients } from '../../data/content.js'

export default function Clients() {
  return (
    <section className="sec"><div className="container c">
      <Reveal variant="up"><Tag>Our Clients</Tag><h2 className="h2 c plain">Worked with world famous brands and partners</h2></Reveal>
      <Reveal variant="blur" delay={120}><div className="marquee"><div className="track">
        {[...clients, ...clients].map(([s, n], i) => <img key={i} src={'/assets/' + s} alt={n} />)}
      </div></div></Reveal>
    </div></section>
  )
}
