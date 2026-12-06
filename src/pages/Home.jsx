import { usePageTitle } from '../hooks/usePageTitle.js'
import Hero from '../components/sections/Hero.jsx'
import Marquee from '../components/sections/Marquee.jsx'
import Services from '../components/sections/Services.jsx'
import Projects from '../components/sections/Projects.jsx'
import About from '../components/sections/About.jsx'
import Stats from '../components/sections/Stats.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { homeMeta } from '../data/content.js'

export default function Home() {
  usePageTitle(homeMeta.title, homeMeta.description)
  return (
    <>
      <Hero />
      <Marquee />
      <Services />
      <Projects />
      <About />
      <Stats />
      <CtaBanner />
    </>
  )
}
