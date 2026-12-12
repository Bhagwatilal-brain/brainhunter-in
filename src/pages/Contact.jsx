import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react'
import { Tag } from '../components/common/Bits.jsx'
import { Reveal, SplitWords } from '../components/common/Motion.jsx'
import EnquiryForm from '../components/common/EnquiryForm.jsx'

const MAP_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120501.31881850868!2d72.73131864335942!3d19.2968764!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b067c9481ea9%3A0x590422f6c0300084!2sOhara%20IT%20Solutions%20-%20Software%20and%20Mobile%20App%20Development%20Company!5e0!3m2!1sen!2sus!4v1797069656372!5m2!1sen!2sus'
const MAP_OPEN_URL = 'https://www.google.com/maps/place/Ohara+IT+Solutions+-+Software+and+Mobile+App+Development+Company/@19.2968764,72.7313186,12z'

export default function Contact() {
  return (<>
    <section className="phero big about-hero"><div className="container c">
      <Reveal variant="down" immediate delay={20}><Tag dark>Contact Us</Tag></Reveal>
      <SplitWords immediate lines={[[['Get', false]], [['In Touch', true]]]} />
      <Reveal variant="blur" immediate delay={200}><p>Ready to transform your HR strategy? Contact us across India, UAE, Oman &amp; GCC Region.</p></Reveal>
    </div></section>
    <section className="sec cinfo-sec"><div className="container grid3 cinfo-grid">
      <Reveal variant="up" delay={0} className="rv-card"><div className="cinfo-card">
        <span className="cinfo-ico cinfo-blue"><Phone size={19} /></span>
        <h3>Phone</h3>
        <a href="tel:+918104449302">+91 81044 49302</a>
        <a href="tel:+918104433276">+91 81044 33276</a>
      </div></Reveal>
      <Reveal variant="up" delay={85} className="rv-card"><div className="cinfo-card">
        <span className="cinfo-ico cinfo-orange"><Mail size={19} /></span>
        <h3>Email</h3>
        <a href="mailto:career@brainhunter.in">career@brainhunter.in</a>
        <a href="mailto:rmg@brainhunter.in">rmg@brainhunter.in</a>
      </div></Reveal>
      <Reveal variant="up" delay={170} className="rv-card"><div className="cinfo-card">
        <span className="cinfo-ico cinfo-green"><MapPin size={19} /></span>
        <h3>Locations</h3>
        <p>14/15, Ostwal Garden, Beverly Park, Mira Road East, Mumbai, Mh 401107</p>
      </div></Reveal>
    </div></section>
    <section className="sec cform-sec"><div className="container cgrid">
      <Reveal variant="left"><h2 className="h2 plain contact-title">Send us a <em>Message</em></h2><p className="muted">Fill out the form and our team will get back to you within 24 hours.</p>
        <EnquiryForm subject="Website Enquiry" buttonClass="btn btn-primary btn-rect" /></Reveal>
      <Reveal variant="right" delay={120} className="map-wrap">
        <a href={MAP_OPEN_URL} target="_blank" rel="noopener noreferrer" className="map-btn">Open in Maps <ExternalLink size={13} /></a>
        <iframe title="map" className="map" loading="lazy" allowFullScreen="" referrerPolicy="strict-origin-when-cross-origin" src={MAP_EMBED_URL} />
      </Reveal>
    </div></section>
  </>)
}
