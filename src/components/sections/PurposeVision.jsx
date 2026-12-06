import { missionVision } from '../../data/about.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function PurposeVision() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label={missionVision.label} title={missionVision.title} />
        <div className="mission-vision-grid">
          <Reveal className="mission-vision-card">
            <h3>{missionVision.missionLabel}</h3>
            <p>{missionVision.mission}</p>
          </Reveal>
          <Reveal className="mission-vision-card">
            <h3>{missionVision.visionLabel}</h3>
            <p>{missionVision.vision}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
