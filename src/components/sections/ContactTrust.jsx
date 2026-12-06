import { contactTrustCards, contactTrustCopy } from '../../data/contact.js'
import Reveal from '../ui/Reveal.jsx'
import SectionHead from '../ui/SectionHead.jsx'

export default function ContactTrust() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label={contactTrustCopy.label} title={contactTrustCopy.title} />
        <div className="contact-trust-grid">
          {contactTrustCards.map((card, index) => (
            <Reveal as="article" className="contact-trust-card" key={card.title}>
              <small>{String(index + 1).padStart(2, '0')}</small>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
