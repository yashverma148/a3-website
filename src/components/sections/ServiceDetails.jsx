import { services, serviceDetails, serviceDetailsCopy } from '../../data/services.js'
import GooButton from '../ui/GooButton.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

export default function ServiceDetails() {
  return serviceDetails.map((detail) => {
    const service = services.find((item) => item.id === detail.id)
    if (!service) return null

    return (
      <section className="sec service-detail" id={service.id} key={service.id}>
        <div className="wrap">
          <SectionHead label={serviceDetailsCopy.sectionLabel} title={service.title} text={service.desc} />
          <div className="service-detail-grid">
            <div>
              <ul className="service-detail-points">
                {detail.details.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <ul className="tg service-detail-tags">
                {detail.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <GooButton to={`/contact?service=${encodeURIComponent(service.title)}`}>
                {serviceDetailsCopy.inquireLabel.replace('{service}', service.title)}
              </GooButton>
            </div>
            <Reveal className="service-deliverables">
              <h3>{serviceDetailsCopy.deliverablesTitle}</h3>
              <ol>
                {detail.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>
    )
  })
}
