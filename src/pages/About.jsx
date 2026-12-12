import AboutHero from '../components/about/AboutHero.jsx'
import TrustedPartner from '../components/about/TrustedPartner.jsx'
import WhyBrainhunter from '../components/about/WhyBrainhunter.jsx'
import GroupCompanies from '../components/about/GroupCompanies.jsx'
import AppointmentCta from '../components/home/AppointmentCta.jsx'

export default function About() {
  return (<>
    <AboutHero /><TrustedPartner /><WhyBrainhunter /><GroupCompanies /><AppointmentCta boxed />
  </>)
}
