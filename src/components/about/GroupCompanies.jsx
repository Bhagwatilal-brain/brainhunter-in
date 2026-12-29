import { ExternalLink } from 'lucide-react'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { network } from '../../data/content.js'

export default function GroupCompanies() {
  return (
    <section className="sec"><div className="container c">
      <SplitWords as="h2" className="h2 c plain group-title" lines={[[['Our Group ', false], ['Companies', true]]]} />
      <Reveal variant="blur" delay={100}><p className="muted">Part of a network of HR excellence across multiple regions</p></Reveal>
      <div className="grid4 net">{network.map(([img, n, d, url], idx) => (
        <Reveal key={n} variant="up" delay={idx * 80} className="net-card">
          <img src={'/assets/' + img} alt={n} /><h4>{n}</h4><p>{d}</p><a href={url} target="_blank" rel="noopener noreferrer">Visit Website <ExternalLink size={13} /></a>
        </Reveal>
      ))}</div>
    </div></section>
  )
}
