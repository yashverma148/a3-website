import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav, brand } from '../../data/content.js'
import GooButton from '../ui/GooButton.jsx'
import { LogoMark } from '../ui/Logo.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()

  // transparent -> solid background on scroll
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname])

  // lock page scroll while the menu is open, close on Escape
  useEffect(() => {
    document.body.classList.toggle('open', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.classList.remove('open')
    }
  }, [open])

  return (
    <header className={solid ? 's' : ''}>
      <Link className="lg" to="/" aria-label={`${brand.name} home`}>
        <LogoMark />
        <span>
          <b>{brand.caps}</b>
          <small>{brand.tagline}</small>
        </span>
      </Link>

      <nav id="nav" aria-label="Main">
        <ul>
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'on' : '')}>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li className="mc">
            <GooButton to="/contact">Get a Free Consultation →</GooButton>
          </li>
        </ul>
      </nav>

      <GooButton to="/contact" small className="hc">Get a Free Consultation →</GooButton>

      <button
        id="bg"
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen((o) => !o)}
      >
        <i /><i />
      </button>
    </header>
  )
}
