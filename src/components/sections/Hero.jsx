import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { brand, hero } from '../../data/content.js'
import { useMotion } from '../../context/MotionContext.jsx'
import { useScramble } from '../../hooks/useScramble.js'
import Reveal from '../ui/Reveal.jsx'
import GooButton from '../ui/GooButton.jsx'
import { Logo3D } from '../ui/Logo.jsx'

export default function Hero() {
  const { reduced } = useMotion()
  const root = useRef(null)
  const blob = useRef(null)
  const logo = useRef(null)
  const label = useScramble(brand.caps, !reduced) // Scramble Decode

  // intro: floating keyword chips + logo pop-in
  useEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.kw li', { y: 24, opacity: 0, filter: 'blur(8px)', stagger: 0.14, delay: 0.9, duration: 0.9, ease: 'power3.out' })
      gsap.from('.l3 img', { scale: 0.6, rotate: -10, opacity: 0, duration: 1.3, ease: 'elastic.out(1,.6)', delay: 0.3 })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  // desktop only: liquid blob follows the cursor, logo tilts, logo drifts on scroll
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer:fine)').matches) return undefined
    const hero = root.current
    const mb = blob.current
    const lg = logo.current
    const mark = lg.querySelector('img')
    const mx = gsap.quickTo(mb, 'x', { duration: 1, ease: 'power3' })
    const my = gsap.quickTo(mb, 'y', { duration: 1, ease: 'power3' })

    const onMove = (e) => {
      const r = hero.getBoundingClientRect()
      mx(e.clientX - r.left)
      my(e.clientY - r.top)
      gsap.to(mark, {
        rotateY: (e.clientX / window.innerWidth - 0.5) * 28,
        rotateX: -(e.clientY / window.innerHeight - 0.5) * 22,
        duration: 0.8,
        overwrite: 'auto',
      })
    }
    const onScroll = () => gsap.set(lg, { y: Math.min(window.scrollY, 900) * -0.08 })

    hero.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      hero.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      gsap.killTweensOf([mb, mark, lg])
      gsap.set(lg, { clearProps: 'transform' })
    }
  }, [reduced])

  return (
    <section className="hero" ref={root}>
      <div className="goo" aria-hidden="true">
        <i className="b b1" /><i className="b b2" /><i className="b b3" /><i className="b b4" />
        <i className="mb" ref={blob} />
      </div>

      <div className="wrap hg">
        <div>
          <Reveal as="p" className="lab">{label}</Reveal>

          <Reveal as="h1">
            {hero.lines.map((line, i) => (
              <span className="mr" key={line}>
                <span className={i === 2 ? 'of' : ''}>{line}</span>
              </span>
            ))}
          </Reveal>

          <p className="cats">
            {hero.categories[0]}
            <br />
            {hero.categories[1]}
          </p>

          <Reveal as="p" className="sub">
            Your <mark>Digital Growth Partner!</mark>
          </Reveal>

          <GooButton to="/contact">{hero.cta} →</GooButton>

          <ul className="kw">
            {hero.keywords.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>

        <div className="l3" ref={logo}>
          <Logo3D />
        </div>
      </div>
    </section>
  )
}
