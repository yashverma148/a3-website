import { engineeringProcess } from '../../data/about.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function EngineeringProcess() {
  return (
    <section className="sec alt">
      <div className="wrap">
        <SectionHead
          label={engineeringProcess.label}
          title={engineeringProcess.title}
          text={engineeringProcess.text}
        />
        <div className="about-process-grid">
          {engineeringProcess.steps.map((step, index) => (
            <Reveal as="article" className="about-process-step" key={step.title}>
              <small>{String(index + 1).padStart(2, '0')}</small>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
