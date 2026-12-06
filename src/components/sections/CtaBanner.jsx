import { cta } from '../../data/content.js'
import Reveal from '../ui/Reveal.jsx'
import WordStagger from '../ui/WordStagger.jsx'
import GooButton from '../ui/GooButton.jsx'

export default function CtaBanner({ content = cta }) {
  return (
    <section className="cta dk">
      <div className="goo" aria-hidden="true">
        <i className="b b1" /><i className="b b2" />
      </div>
      <div className="wrap">
        <Reveal as="h2">
          <span className="mr"><span>{content.line1}</span></span>
          <Reveal as="span" className="zp">{content.line2}</Reveal> {/* Zoom Punch */}
        </Reveal>
        <WordStagger text={content.text} className="lead" />
        <GooButton to="/contact">{content.button}</GooButton>
      </div>
    </section>
  )
}
