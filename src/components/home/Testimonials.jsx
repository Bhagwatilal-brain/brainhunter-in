import { useEffect, useState } from 'react'
import { Star } from 'lucide-react'
import { Reveal, SplitWords } from '../common/Motion.jsx'
import { testimonials } from '../../data/content.js'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || testimonials.length < 2) return
    const id = setInterval(() => setIndex(i => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [paused])

  const [name, role, rating, quote] = testimonials[index]

  return (
    <section className="sec navy testi-sec"><div className="container c">
      <Reveal variant="up"><span className="eyebrow">Testimonials</span></Reveal>
      <SplitWords as="h2" className="h2 c wh testi-title" lines={[[['What Our Clients', false]], [['Say About Us', true]]]} />
      <Reveal variant="scale" delay={120}>
        <div className="testi-card" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <span className="testi-quote" aria-hidden="true">
            <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
              <path d="M10.5 11.5H5.5C4.1 11.5 3 10.4 3 9V5.5C3 4.1 4.1 3 5.5 3H8.5C9.9 3 11 4.1 11 5.5V12.5C11 16.4 8.2 19 4.5 19.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22.5 11.5H17.5C16.1 11.5 15 10.4 15 9V5.5C15 4.1 16.1 3 17.5 3H20.5C21.9 3 23 4.1 23 5.5V12.5C23 16.4 20.2 19 16.5 19.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div key={name} className="testi-body">
            <h3>{name}</h3>
            <small>{role}</small>
            <div className="testi-stars" aria-label={`${rating} out of 5 stars`}>
              {[0, 1, 2, 3, 4].map(i => (
                <Star key={i} size={16} color="#fbbf24" fill={i < rating ? '#fbbf24' : 'none'} />
              ))}
            </div>
            <p>{quote}</p>
          </div>
        </div>
      </Reveal>
      <div className="testi-dots">
        {testimonials.map(([n], i) => (
          <button key={n} type="button" className={i === index ? 'active' : ''} aria-label={`Show testimonial from ${n}`} onClick={() => setIndex(i)} />
        ))}
      </div>
    </div></section>
  )
}
