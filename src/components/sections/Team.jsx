import { useState } from 'react'
import {
  team,
  teamFilters,
  teamLeaders,
  teamPage,
} from '../../data/team.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import TeamPortrait from './TeamPortrait.jsx'

export default function Team() {
  const [step, setStep] = useState(0)
  const [filter, setFilter] = useState('All')
  const visibleMembers = filter === 'All' ? team : team.filter((member) => member.category === filter)

  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead label={teamPage.label} title={teamPage.title} text={teamPage.text} />
        <ul className="team-chips">
          {teamPage.chips.map((chip) => <li key={chip}>{chip}</li>)}
        </ul>

        <div className="team-stepper" aria-label={teamPage.stepperLabel}>
          {teamPage.steps.map((label, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={step === index}
              className={step === index ? 'active' : ''}
              onClick={() => setStep(index)}
            >
              {label}
            </button>
          ))}
        </div>

        {step === 0 ? (
          <>
            <div className="team-leaders">
              {teamLeaders.map((leader) => (
                <Reveal as="article" className="team-leader fd" key={leader.name}>
                  <small className="team-leader-type">{leader.type}</small>
                  <div className="team-photo-placeholder team-leader-portrait">
                    <TeamPortrait name={leader.name} variant={leader.portraitVariant} />
                  </div>
                  <h3>{leader.name}</h3>
                  <p className="team-leader-role">{leader.role}</p>
                  <p className="team-leader-specialty">{leader.specialty}</p>
                  <blockquote>
                    <strong>{leader.noteLabel}</strong>
                    <span>{`“${leader.quote}”`}</span>
                  </blockquote>
                  <span className="team-badge">{leader.badge}</span>
                </Reveal>
              ))}
            </div>
            <Reveal className="team-next-step fd">
              <div>
                <h3>{teamPage.nextTitle}</h3>
                <p>{teamPage.nextText}</p>
              </div>
              <button className="team-next-button" type="button" onClick={() => setStep(1)}>
                <b>{teamPage.nextButton}</b>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" /></svg>
              </button>
            </Reveal>
          </>
        ) : (
          <>
            <button className="team-back" type="button" onClick={() => setStep(0)}>
              {teamPage.backButton}
            </button>
            <div className="team-filters" aria-label={teamPage.filterLabel}>
              {teamFilters.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={filter === category}
                  className={filter === category ? 'active' : ''}
                  onClick={() => setFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            {visibleMembers.length ? (
              <div className="team-core-grid">
                {visibleMembers.map((member) => (
                  <Reveal as="article" className="team-core-card fd" key={member.name}>
                    <div className={`team-photo-placeholder${member.photoSrc ? ' has-photo' : ' has-portrait'}`}>
                      {member.photoSrc
                        ? <img className="team-member-photo" src={member.photoSrc} alt={member.photoAlt} />
                        : <TeamPortrait name={member.name} variant={member.portraitVariant} />}
                    </div>
                    <small className="team-active">{teamPage.activeMemberLabel}</small>
                    <h3>{member.name}</h3>
                    <p className="team-core-role">{member.role}</p>
                    <p>{member.description}</p>
                  </Reveal>
                ))}
              </div>
            ) : (
              <p className="team-empty">{teamPage.emptyFilterMessage}</p>
            )}
          </>
        )}
      </div>
    </section>
  )
}
