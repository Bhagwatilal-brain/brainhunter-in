import { BookOpen } from 'lucide-react'
import { Tag } from '../components/common/Bits.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import AppointmentCta from '../components/home/AppointmentCta.jsx'
import './blogEmpty.css'

export default function Blog() {
  return (<>
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark>Our Blog</Tag></Reveal>
      <SplitWords immediate lines={[[['Insights', false]], [['& Resources', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>Stay updated with the latest trends in recruitment, HR technology, and career advice</p></Reveal>
    </div></section>
    <section className="sec light" aria-labelledby="blog-empty-title">
      <div className="container">
        <div className="blog-empty">
          <span className="blog-empty-icon" aria-hidden="true"><BookOpen size={30} strokeWidth={1.7} /></span>
          <h2 id="blog-empty-title">New insights and articles coming soon</h2>
          <p>Check back for fresh perspectives on recruitment, HR technology, and career growth.</p>
        </div>
      </div>
    </section>
    <AppointmentCta boxed />
  </>)
}
