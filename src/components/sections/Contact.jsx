import { contactIntro } from '../../data/contact.js'
import SectionHead from '../ui/SectionHead.jsx'
import ContactForm from './ContactForm.jsx'
import ContactMaps from './ContactMaps.jsx'
import VerifiedContact from './VerifiedContact.jsx'
import ContactSocial from './ContactSocial.jsx'
import ContactTrust from './ContactTrust.jsx'
import ContactFaq from './ContactFaq.jsx'

export default function Contact() {
  return (
    <>
      <section className="sec">
        <div className="wrap cg">
          <div className="contact-intro">
            <SectionHead label={contactIntro.label} title={contactIntro.title} text={contactIntro.text} />
          </div>
          <ContactForm />
        </div>
      </section>
      <ContactMaps />
      <VerifiedContact />
      <ContactSocial />
      <ContactTrust />
      <ContactFaq />
    </>
  )
}
