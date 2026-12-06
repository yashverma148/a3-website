import { Link } from 'react-router-dom'
import { brand, footer, footerNav } from '../../data/content.js'
import { contact } from '../../data/contact.js'
import { services } from '../../data/services.js'
import { LogoMark } from '../ui/Logo.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'

export default function Footer() {
  return (
    <footer className="dk">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="lg" to="/">
              <LogoMark />
              <span><b>{brand.name}</b></span>
            </Link>
            <p>{footer.text}</p>
            <ul>
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.phoneHref}>{contact.phone}</a></li>
              <li style={{ marginTop: 8 }}><SocialLinks /></li>
            </ul>
          </div>

          <div>
            <h4>NAVIGATION</h4>
            <ul>
              {footerNav.map((l) => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>SERVICES</h4>
            <ul>
              {services.map((s) => (
                <li key={s.id}><Link to={`/services#${s.id}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>SYSTEM STATUS</h4>
            <span className="ok">{footer.statusTitle}</span>
            <p>{footer.statusText}</p>
          </div>
        </div>

        <div className="fb">
          <span>{footer.copyright}</span>
          <div>
            <Link to={contact.adminLogin}>Admin Login</Link>
            <Link to="/contact">Inquiries</Link>
            <Link to="/career">Careers</Link>
            <Link to="/services">Services</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
