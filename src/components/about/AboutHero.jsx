import { Tag } from '../common/Bits.jsx'
import { Reveal, SplitWords } from '../common/Motion.jsx'

export default function AboutHero() {
  return (
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark>About Brainhunter</Tag></Reveal>
      <SplitWords immediate lines={[[['Empowering Businesses with', false]], [['AI for Growth', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>With over 21+ years of expertise, we deliver innovative HR solutions across India, UAE &amp; GCC Region.</p></Reveal>
    </div></section>
  )
}
