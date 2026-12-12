import Hero from '../components/home/Hero.jsx'
import Clients from '../components/home/Clients.jsx'
import AboutIntro from '../components/home/AboutIntro.jsx'
import CoreServices from '../components/home/CoreServices.jsx'
import Expertise from '../components/home/Expertise.jsx'
import StatsBand from '../components/home/StatsBand.jsx'
import Aspiration from '../components/home/Aspiration.jsx'
import Process from '../components/home/Process.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import AppointmentCta from '../components/home/AppointmentCta.jsx'

export default function Home() {
  return (<>
    <Hero /><Clients /><AboutIntro /><CoreServices /><Expertise /><StatsBand /><Aspiration showCards={false} /><Process /><Testimonials /><Aspiration showIntro={false} light /><AppointmentCta />
  </>)
}
