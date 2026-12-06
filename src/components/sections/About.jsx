import { Link } from 'react-router-dom'
import { about, companyValues } from '../../data/about.js'
import SectionHead from '../ui/SectionHead.jsx'
import WordStagger from '../ui/WordStagger.jsx'
import Reveal from '../ui/Reveal.jsx'
import { LogoMark } from '../ui/Logo.jsx'

export default function About({ showLink = true }) {
  return (
    <section className="sec alt">
      <div className="wrap ag">
        <div>
          <SectionHead label={about.label} title={about.title} />
          <WordStagger text={about.text} className="big" />
          <ul className="vl">
            {companyValues.map((v, i) => (
              <li key={v}><span>{String(i + 1).padStart(2, '0')}</span>{v}</li>
            ))}
          </ul>
          {showLink && <Link className="lnk" to="/contact">{about.cta}</Link>}
        </div>

        <Reveal as="figure" className="fd">
          <div className="im">
            <div>
              <LogoMark />
              <em>Image placeholder: reception photo to be added</em>
            </div>
          </div>
          <figcaption>{about.caption}</figcaption>
        </Reveal>
      </div>
    </section>
  )
}
