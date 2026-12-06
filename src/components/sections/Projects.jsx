import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  industries,
  projectBadges,
  projectCardCopy,
  projectFilters,
  projects,
  projectsIntro,
} from '../../data/projects.js'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectStats from './ProjectStats.jsx'

export default function Projects({ showLink = true, fullPage = false }) {
  const [filter, setFilter] = useState('All Projects')
  const projectList = fullPage ? projects : projects.slice(0, 3)
  const filteredProjects = filter === 'All Projects'
    ? projectList
    : projectList.filter((project) => project.category === filter)

  return (
    <>
      <section className="sec">
        <div className="wrap">
          <SectionHead
            label={projectsIntro.label}
            title={projectsIntro.title}
            text={fullPage ? projectsIntro.text : undefined}
          >
            <Reveal as="p" className="lead sq">
              <span>{projectsIntro.tagline}</span>
              <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 8c12-9 24 9 36 0s24 9 36 0 24 9 36 0 24 9 36 0 24 9 36 0 24 9 36 0 24 9 36 0 24 9 36 0" />
              </svg>
            </Reveal>
          </SectionHead>

          {fullPage && (
            <>
              <div className="project-badge">
                <strong>{projectBadges.title}</strong>
                <span>{projectBadges.text}</span>
              </div>
              <ProjectStats />
              <div className="project-filters" aria-label={projectCardCopy.filterLabel}>
                {projectFilters.map((category) => (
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
            </>
          )}

          <div className="pg">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} variant={fullPage ? 'full' : 'home'} />
            ))}
            {filteredProjects.length === 0 && (
              <p className="project-empty">{projectCardCopy.emptyMessage}</p>
            )}
          </div>
          {showLink && <Link className="lnk" to="/projects">{projectCardCopy.viewAllLabel}</Link>}
        </div>
      </section>

      {fullPage && (
        <section className="sec project-industries">
          <div className="wrap">
            <h2>{projectCardCopy.industriesTitle}</h2>
            <ul className="tg">
              {industries.map((industry) => <li key={industry}>{industry}</li>)}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
