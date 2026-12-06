import { usePageTitle } from '../hooks/usePageTitle.js'
import About from '../components/sections/About.jsx'
import PurposeVision from '../components/sections/PurposeVision.jsx'
import EngineeringProcess from '../components/sections/EngineeringProcess.jsx'
import CorePrinciples from '../components/sections/CorePrinciples.jsx'
import Stats from '../components/sections/Stats.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { aboutMeta } from '../data/about.js'

export default function AboutPage() {
  usePageTitle(aboutMeta.title, aboutMeta.description)
  return (
    <>
      <About showLink={false} />
      <PurposeVision />
      <EngineeringProcess />
      <CorePrinciples />
      <Stats />
      <CtaBanner />
    </>
  )
}
