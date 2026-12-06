import { Link } from 'react-router-dom'
import { services, servicesIntro, serviceCardCopy, servicePortfolioIntro } from '../../data/services.js'
import SectionHead from '../ui/SectionHead.jsx'
import ServiceCard from './ServiceCard.jsx'

export default function Services({ showLink = true, limit = 6, fullPage = false }) {
  const intro = fullPage ? servicePortfolioIntro : servicesIntro
  return (
    <section className="sec alt">
      <div className="wrap">
        <div className="services-head">
          <SectionHead label={intro.label} title={intro.title} text={fullPage ? undefined : intro.text} />
        </div>
        <div className="sg">
          {services.slice(0, limit).map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        {showLink && (
          <Link className="lnk" to="/services">{serviceCardCopy.viewAllLabel}</Link>
        )}
      </div>
    </section>
  )
}
