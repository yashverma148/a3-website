import { socialConnect } from '../../data/contact.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import SocialIcon from '../ui/SocialIcon.jsx'

export default function ContactSocial() {
  return (
    <section className="sec alt">
      <div className="wrap">
        <SectionHead label={socialConnect.label} title={socialConnect.title} />
        <div className="contact-social-grid">
          {socialConnect.channels.map((channel) => (
            <Reveal as="article" className={`contact-social-card ${channel.theme}`} key={channel.name}>
              <span className="social-icon-badge"><SocialIcon name={channel.icon} /></span>
              <h3>{channel.name}</h3>
              <p>{channel.description}</p>
              <a className={`social-action ${channel.theme}`} href={channel.href} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={channel.icon} />{channel.button}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
