import { Link } from 'react-router-dom'
import { serviceBadges, servicesCta, servicesIntro, serviceVisual } from '../../data/services.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import GooButton from '../ui/GooButton.jsx'

export default function ServicesHero() {
  return (
    <section className="sec services-hero">
      <div className="wrap services-hero-grid">
        <div>
          <SectionHead {...servicesIntro} />
          <ul className="service-badges">
            {serviceBadges.map((badge) => <li key={badge}>{badge}</li>)}
          </ul>
          <GooButton to="/contact">{servicesCta.button}</GooButton>
        </div>
        <Reveal as="figure" className="service-visual fd">
          <div className="service-visual-art" aria-hidden="true">
            <div className="service-device service-device-main"><i /><i /><i /></div>
            <div className="service-device service-device-tablet"><i /><i /></div>
            <div className="service-device service-device-phone"><i /></div>
          </div>
          <strong>{serviceVisual.title}</strong>
          <figcaption>{serviceVisual.caption}</figcaption>
        </Reveal>
      </div>
    </section>
  )
}
