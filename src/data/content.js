// Shared navigation, brand, homepage, statistics, and footer content.

export const brand = {
  name: 'A3 Web & Software Services',
  caps: 'A3 WEB & SOFTWARE SERVICES',
  tagline: 'BUILDING DIGITAL EXCELLENCE',
  message: 'Your Digital Growth Partner!',
}

export const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Our Team' },
  { to: '/career', label: 'Career' },
  { to: '/contact', label: 'Contact' },
]

export const footerNav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/team', label: 'Our Team' },
  { to: '/career', label: 'Career' },
  { to: '/contact', label: 'Contact' },
]

export const hero = {
  lines: ['BUILDING', 'DIGITAL', 'EXCELLENCE'],
  categories: ['Websites | Mobile Apps | Custom Software', 'Digital Marketing | ERP Solutions'],
  keywords: ['Enterprise Performance', 'Scalable Cloud Architecture', 'Tailored Business Solutions'],
  cta: 'Let’s Grow Together',
}

// Category ticker, taken from the live site's hero strip
export const categories = [
  'Web Development',
  'Mobile Applications',
  'E-Commerce Solutions',
  'Custom Software',
  'Digital Marketing & SEO',
  'ERP Solutions',
]

// Supplied statistics: do not change without confirmation
export const stats = [
  { to: 10, suffix: '+', label: 'Happy Clients' },
  { to: 5, suffix: '+', label: 'Projects Delivered' },
  { to: 4, suffix: '', label: 'Months of Experience' },
  { to: 100, suffix: '%', label: 'Client Satisfaction' },
]

export const cta = {
  line1: 'Have a Project Idea?',
  line2: 'Let’s Build It Together!',
  text: 'We provide custom web applications, mobile apps, tailored software, and enterprise ERP solutions built for real business impact.',
  button: 'Get a Free Consultation →',
}

export const footer = {
  text: 'Delivering high-performance websites, mobile app development, custom software solutions, graphics design, technical SEO, and scalable cloud architectures.',
  statusTitle: 'Systems Operational',
  statusText: 'All digital services online. Dedicated 24/7 technical support and rapid project turnaround.',
  copyright: '© 2026 A3 Web & Software Services. All rights reserved.',
}

export const homeMeta = {
  title: 'A3 Web & Software Services | Modern Web, App & Software Development',
  description: 'A3 Web & Software Services crafts high-performance web applications, mobile app development, custom software, graphics design, and scalable cloud architectures.',
}
