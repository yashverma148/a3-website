import { usePageTitle } from '../hooks/usePageTitle.js'
import Contact from '../components/sections/Contact.jsx'
import { contactMeta } from '../data/contact.js'

export default function ContactPage() {
  usePageTitle(contactMeta.title, contactMeta.description)
  return <Contact />
}
