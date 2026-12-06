import { Link } from 'react-router-dom'
import Reveal from '../ui/Reveal.jsx'
import ServiceIcon from '../ui/ServiceIcon.jsx'
import { serviceCardCopy } from '../../data/services.js'

export default function ServiceCard({ service }) {
  // liquid fill starts from the point where the cursor enters the card
  const onEnter = (e) => {
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  return (
    <Reveal as="article" className="sc fd" onPointerEnter={onEnter}>
      <small>{service.n}</small>
      <div className={`service-card-art service-card-art-${service.icon}`} aria-hidden="true">
        <span className="service-card-art-glow" />
        <span className="service-card-art-panel service-card-art-panel-one" />
        <span className="service-card-art-panel service-card-art-panel-two" />
        <ServiceIcon name={service.icon} />
      </div>
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
      <Link to={`/services#${service.id}`}>{serviceCardCopy.learnMoreLabel}</Link>
    </Reveal>
  )
}
