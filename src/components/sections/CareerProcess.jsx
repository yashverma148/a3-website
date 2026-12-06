import { hiringProcess, hiringQuote, careerSectionCopy } from '../../data/careers.js'
import Reveal from '../ui/Reveal.jsx'

export default function CareerProcess() {
  return (
    <section className="sec career-process">
      <div className="wrap">
        <Reveal as="h2">
          <span className="mr"><span>{careerSectionCopy.processTitle}</span></span>
        </Reveal>
        <div className="career-process-grid">
          {hiringProcess.map((step, index) => (
            <Reveal as="article" className="career-process-step" key={step.title}>
              <small>{index + 1}</small>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
        <blockquote>{`“${hiringQuote}”`}</blockquote>
      </div>
    </section>
  )
}
