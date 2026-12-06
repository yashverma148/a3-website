import { usePageTitle } from '../hooks/usePageTitle.js'
import Career from '../components/sections/Career.jsx'
import { careersMeta } from '../data/careers.js'

export default function CareerPage() {
  usePageTitle(careersMeta.title, careersMeta.description)
  return <Career />
}
