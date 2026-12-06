import { Link } from 'react-router-dom'
import { careerApplicationCopy, careerRoles, careerSectionCopy } from '../../data/careers.js'
import Reveal from '../ui/Reveal.jsx'
import WordStagger from '../ui/WordStagger.jsx'
import GooButton from '../ui/GooButton.jsx'

export default function CareerOpportunities() {
  return (
    <section className="sec alt" id="open-opportunities">
      <div className="wrap">
        <Reveal as="h2">
          <span className="mr"><span>{careerSectionCopy.opportunitiesTitle}</span></span>
        </Reveal>
        <WordStagger text={careerSectionCopy.opportunitiesText} className="lead" />
        <div className="career-roles">
          {careerRoles.map((role) => (
            <Reveal as="article" className="career-role fd" key={role.title}>
              <div className="career-role-meta"><span>{role.type}</span><span>{role.mode}</span></div>
              <h3>{role.title}</h3>
              <p>{role.description}</p>
              <Link className="lnk" to={`/career?role=${encodeURIComponent(role.title)}#application-form-section`}>
                {careerApplicationCopy.applyButton}
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="career-callout">
          <div>
            <h3>{careerApplicationCopy.calloutTitle}</h3>
            <p>{careerApplicationCopy.calloutText}</p>
          </div>
          <GooButton to="/career#application-form-section">{careerApplicationCopy.calloutButton}</GooButton>
        </div>
      </div>
    </section>
  )
}
