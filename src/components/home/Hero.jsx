import { Link } from 'react-router-dom'
import { Download, Trophy, Users } from 'lucide-react'
import { Tag, Cta } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'

export default function Hero() {
  return (
    <section className="hero hero-anim"><div className="container hgrid">
      <div>
        <Reveal variant="down" immediate delay={20}><Tag dark><span className="tag-dot" />HR Solutions</Tag></Reveal>
        <SplitWords immediate lines={[
          [['Advancing Your ', false], ['HR', true]],
          [['Strategy', true], [' with AI', false]],
          [['Innovation', false]],
        ]} />
        <Reveal variant="blur" immediate delay={220}><p>We lead in artificial intelligence and data science, delivering transformative HR solutions across India, UAE &amp; GCC Region.</p></Reveal>
        <Reveal variant="up" immediate delay={300}><div className="row"><Cta to="/contact">Contact Us</Cta><Link to="/bh-app" className="btn btn-ghost"><Download size={16} /> Get BH App</Link></div></Reveal>
        <Reveal variant="up" immediate delay={380}><div className="mini">
          <div><span><Trophy size={18} /></span><b>21+</b><small>Years Experience</small></div>
          <div><span><Users size={18} /></span><b>250k+</b><small>Candidates Database</small></div>
        </div></Reveal>
      </div>
      <Reveal variant="clip" immediate delay={140} className="himg">
        <img src="/assets/about.png" alt="HR interview" />
        <div className="float f1"><b>200+</b><small>Companies Trust Us</small></div>
        <div className="float f2"><span className="dot"><Users size={18} /></span><div><b>2k+</b><small>Jobs Placed</small></div></div>
      </Reveal>
    </div></section>
  )
}
