const mapAddress = 'A3 Web & Software Services, New Delhi, India'

export const contact = {
  email: 'a3services.inn@gmail.com',
  phone: '+91 9625478051',
  phoneHref: 'tel:+919625478051',
  whatsapp: 'https://wa.me/919625478051',
  instagram: 'https://instagram.com/a3services.in',
  adminLogin: '/admin/login',
  mapsUrl: 'https://maps.app.goo.gl/UXNcP6HNq9UNoS3k7?g_st=ac',
}

export const contactIntro = {
  label: 'GET IN TOUCH',
  title: 'Let’s Build Your Success Together',
  text: 'Connect directly with our engineering coordinators to evaluate your requirements, project scope, and development roadmap.',
}

export const contactFormCopy = {
  title: 'Contact & Project Inquiry',
  description: 'Fill out the inquiry form below to initiate technical consultation or project scoping.',
  submitButton: 'Submit Project Inquiry',
  fields: {
    name: 'Full Name *',
    email: 'Business Email *',
    phone: 'Phone Number *',
    service: 'Service of Interest *',
    subject: 'Inquiry Subject *',
    description: 'Project Description & Requirements *',
  },
  whatsappButton: 'Send on WhatsApp',
  emailButton: 'Open Email Draft',
  savedConfirmation: 'Your inquiry has been saved securely for the team.',
  manualConfirmation: 'Your details were not saved to the admin inbox. Send the email draft or use WhatsApp instead.',
  mailFields: {
    name: 'Full Name',
    email: 'Business Email',
    phone: 'Phone Number',
    service: 'Service of Interest',
    subject: 'Inquiry Subject',
    description: 'Project Description & Requirements',
  },
  confirmation: 'Your inquiry is ready. You can also send the same details on WhatsApp.',
}

export const serviceInterestOptions = [
  'Website Development',
  'App Development',
  'Software Development',
  'Custom Software Solutions',
  'Graphics Designing',
  'SEO Services',
  'Database Architecture & Cloud Solutions',
  'Mobile Apps',
  'ERP Solutions',
  'E-Commerce',
  'Academic Projects',
  'Websites',
  'Custom Software',
]

export const mapsCopy = {
  title: 'Find Us on Google Maps',
  description: 'Visit our technology center for project consultations & technical scoping',
  addressLabel: 'Headquarters',
  address: mapAddress,
  linkText: 'Open this address in Google Maps',
  status: 'Google Maps address search',
  details: [
    { label: 'Headquarters', value: 'A3 Web & Software Services, New Delhi, India' },
    { label: 'Office Hours', value: 'Monday – Saturday: 9:30 AM – 7:00 PM IST' },
    { label: 'Consultation', value: 'Walk-ins & Scheduled Appointments' },
  ],
}

export const verifiedContact = {
  label: 'Verified Official Contact',
  title: 'A3 Web & Software Services',
  badge: 'Official Direct Channel',
  description: 'Direct communication for websites, apps, custom software, ERP solutions, graphics design, and SEO services.',
  social: [
    { name: 'WhatsApp', icon: 'whatsapp', theme: 'whatsapp', value: '+91 9625478051', href: contact.whatsapp, action: 'Chat →' },
    { name: 'Instagram', icon: 'instagram', theme: 'instagram', value: '@a3services.in', href: contact.instagram, action: 'Follow →' },
  ],
}

export const socialConnect = {
  label: 'Connect Directly On Social',
  title: 'Instant messaging & design portfolio updates',
  channels: [
    { name: 'WhatsApp', icon: 'whatsapp', theme: 'whatsapp', description: 'Fast response & scoping chat', button: 'Open WhatsApp →', href: contact.whatsapp },
    { name: 'Instagram', icon: 'instagram', theme: 'instagram', description: 'Case studies & design work', button: 'Visit Instagram →', href: contact.instagram },
  ],
}

export const contactTrustCopy = {
  label: 'OUR COMMITMENT',
  title: 'Trust, Confidentiality & Reliable Delivery',
}

export const contactTrustCards = [
  {
    title: '24-Hour Response SLA',
    description: 'Guaranteed Review: Every project inquiry is directly analyzed by senior engineers. You will receive structured scoping feedback within 24 hours.',
  },
  {
    title: 'Strict Confidentiality & NDA',
    description: 'IP & Idea Protected: Your business concept, specifications, and architecture are treated with strict confidentiality. Mutual NDAs available upon request.',
  },
  {
    title: 'A3 Headquarters & Engineering Center',
    description: 'Dedicated Infrastructure: Our engineering, design, and product teams work collaboratively to deliver enterprise-grade digital products with high reliability.',
  },
]

export const contactFaq = {
  label: 'FREQUENTLY ASKED QUESTIONS',
  title: 'Inquiry & Development FAQ',
  items: [
    {
      question: 'How does A3 Web & Software Services handle project scoping?',
      answer: 'We evaluate your requirements, conduct an architectural assessment, identify data models and UI interactions, and provide an unambiguous technical delivery plan.',
    },
    {
      question: 'Can you integrate with our existing databases, APIs, or cloud platforms?',
      answer: 'Yes. We build secure integration layers connecting seamlessly with on-premise databases, legacy systems, third-party APIs, and modern cloud platforms.',
    },
    {
      question: 'What is your typical initial response time?',
      answer: 'Every inquiry submitted through this portal is routed directly to our engineering leads and acknowledged within 24 hours.',
    },
  ],
}

export const contactMeta = {
  title: 'Contact | A3 Web & Software Services',
  description: contactIntro.text,
}
