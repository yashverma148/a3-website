import { contact, mapsCopy } from '../../data/contact.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function ContactMaps() {
  return (
    <section className="sec alt">
      <div className="wrap">
        <SectionHead title={mapsCopy.title} text={mapsCopy.description} />
        <Reveal className="maps-card">
          <a
            className="maps-card-visual"
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${mapsCopy.linkText}: ${mapsCopy.address}`}
          >
            <div className="maps-art" aria-hidden="true"><span /><span /><span /></div>
            <span className="maps-pin" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>
            </span>
            <span className="maps-address">
              <small>{mapsCopy.addressLabel}</small>
              <strong>{mapsCopy.address}</strong>
              <span>{mapsCopy.linkText}</span>
            </span>
          </a>
          <ul>
            {mapsCopy.details.filter((detail) => detail.label !== mapsCopy.addressLabel).map((detail) => (
              <li key={detail.label}><strong>{detail.label}</strong><span>{detail.value}</span></li>
            ))}
          </ul>
          <a className="maps-open" href={contact.mapsUrl} target="_blank" rel="noopener noreferrer">
            {mapsCopy.linkText}<span aria-hidden="true">↗</span>
          </a>
          <small>{mapsCopy.status}</small>
        </Reveal>
      </div>
    </section>
  )
}
