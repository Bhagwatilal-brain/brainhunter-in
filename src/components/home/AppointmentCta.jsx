import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../common/Motion.jsx'

export default function AppointmentCta({ boxed = false }) {
  const banner = (
    <section className={'sec navy appt-sec' + (boxed ? ' appt-boxed' : '')}><div className="container c">
      <Reveal variant="up"><h2>Need an appointment?</h2></Reveal>
      <Reveal variant="blur" delay={90}><p>We&apos;re here to help with talent acquisition challenges across India, UAE &amp; GCC Region.</p></Reveal>
      <Reveal variant="scale" delay={160}><Link to="/contact" className="btn btn-white">Contact Now <ArrowRight size={16} /></Link></Reveal>
    </div></section>
  )
  return boxed ? <div className="appt-wrap"><div className="container">{banner}</div></div> : banner
}
