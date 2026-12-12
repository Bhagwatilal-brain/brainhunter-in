import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Icon from './Icon.jsx'

export const Tag = ({ children, dark }) => <span className={dark ? 'tag tag-dark' : 'tag'}>{children}</span>
export const Title = ({ light, dark, accent, center }) => (
  <h2 className={'h2' + (center ? ' c' : '')}>{light} {accent && <><br /><em>{accent}</em></>}</h2>
)
export const PageHero = ({ tag, icon, title, accent, text }) => (
  <section className="phero"><div className="container c">
    <Tag dark>{icon && <Icon name={icon} size={13} />} {tag}</Tag>
    <h1>{title}<br /><em>{accent}</em></h1><p>{text}</p>
  </div></section>
)
export const Card = ({ icon, title, text }) => (
  <div className="card"><span className="ico"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></div>
)
export const Cta = ({ to, children }) => <Link to={to} className="btn btn-primary">{children} <ArrowRight size={16} /></Link>
