import { Link } from 'react-router-dom'
import { careerPerks, careersIntro } from '../../data/careers.js'
import SectionHead from '../ui/SectionHead.jsx'
import CareerOpportunities from './CareerOpportunities.jsx'
import CareerProcess from './CareerProcess.jsx'
import CareerApplication from './CareerApplication.jsx'

export default function Career() {
  return (
    <>
      <section className="sec career-hero">
        <div className="wrap career-hero-grid">
          <div>
            <SectionHead label={careersIntro.label} title={careersIntro.title} text={careersIntro.text} />
            <div className="career-hero-actions">
              <Link className="btn" to="/career#open-opportunities">
                <span className="g"><i /><i /><i /></span>
                <b>{careersIntro.exploreButton}</b>
              </Link>
              <Link className="btn" to="/career#application-form-section">
                <span className="g"><i /><i /><i /></span>
                <b>{careersIntro.joinButton}</b>
              </Link>
            </div>
          </div>
          <ul className="career-perks">
            {careerPerks.map((perk) => <li key={perk}>{perk}</li>)}
          </ul>
        </div>
      </section>
      <CareerOpportunities />
      <CareerProcess />
      <CareerApplication />
    </>
  )
}
