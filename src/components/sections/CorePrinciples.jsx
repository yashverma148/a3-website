import { corePrinciples } from '../../data/about.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function CorePrinciples() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label={corePrinciples.label} title={corePrinciples.title} />
        <div className="core-principles-grid">
          {corePrinciples.cards.map((card) => (
            <Reveal as="article" className="core-principle" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
