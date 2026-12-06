import { contact, verifiedContact } from '../../data/contact.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import SocialIcon from '../ui/SocialIcon.jsx'

export default function VerifiedContact() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label={verifiedContact.label} title={verifiedContact.title} text={verifiedContact.description} />
        <Reveal className="verified-contact">
          <strong>{verifiedContact.badge}</strong>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <div className="verified-socials">
            {verifiedContact.social.map((item) => (
              <div className={`verified-social-card ${item.theme}`} key={item.name}>
                <span className="social-icon-badge"><SocialIcon name={item.icon} /></span>
                <div className="verified-social-details">
                  <span>{item.name}</span>
                  <b>{item.value}</b>
                  <a className={`social-action ${item.theme}`} href={item.href} target="_blank" rel="noopener noreferrer">
                    <SocialIcon name={item.icon} />{item.action}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
