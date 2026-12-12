import { useState } from 'react'
import { User, Folder } from 'lucide-react'
import { Tag } from '../components/common/Bits.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import AppointmentCta from '../components/home/AppointmentCta.jsx'
import { posts } from '../data/content.js'

export default function Blog() {
  const [open, setOpen] = useState(null)
  return (<>
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark>Our Blog</Tag></Reveal>
      <SplitWords immediate lines={[[['Insights', false]], [['& Resources', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>Stay updated with the latest trends in recruitment, HR technology, and career advice</p></Reveal>
    </div></section>
    <section className="sec light"><div className="container posts">{posts.map(([t, c, e], i) => (
      <Reveal key={t} variant="up" delay={(i % 3) * 70}>
        <article className="post"><div className="meta"><span><User size={13} /> Admin</span><span><Folder size={13} /> {c}</span></div>
          <h3>{t}</h3><hr /><p>{open === i ? e : e.slice(0, 102).trimEnd() + '...'}</p><button className="btn btn-primary sm" onClick={() => setOpen(open === i ? null : i)}>{open === i ? 'Show less' : 'Learn more'}</button></article>
      </Reveal>
    ))}</div></section>
    <AppointmentCta boxed />
  </>)
}
