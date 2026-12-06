import { usePageTitle } from '../hooks/usePageTitle.js'
import Services from '../components/sections/Services.jsx'
import ServicesHero from '../components/sections/ServicesHero.jsx'
import ServiceDetails from '../components/sections/ServiceDetails.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { servicesCta, servicesMeta } from '../data/services.js'

export default function ServicesPage() {
  usePageTitle(servicesMeta.title, servicesMeta.description)
  return (
    <>
      <ServicesHero />
      <Services showLink={false} limit={7} fullPage />
      <ServiceDetails />
      <CtaBanner content={servicesCta} />
    </>
  )
}
