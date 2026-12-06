import { contact } from '../../data/contact.js'

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`sr ${className}`}>
      <a className="pill" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.4z" />
          <path d="M9.2 8.6c0 3 3.2 6.2 6.2 6.2l1.2-1.4-2-1-.9.8c-.9-.4-1.8-1.3-2.2-2.2l.8-.9-1-2z" />
        </svg>
        WhatsApp
      </a>
      <a className="pill" href={contact.instagram} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" />
        </svg>
        Instagram
      </a>
    </div>
  )
}
