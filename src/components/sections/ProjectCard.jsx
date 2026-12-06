import { Link } from 'react-router-dom'
import gsap from 'gsap'
import Reveal from '../ui/Reveal.jsx'
import { useMotion } from '../../context/MotionContext.jsx'
import { projectCardCopy } from '../../data/projects.js'
import ProjectArtwork from './ProjectArtwork.jsx'

export default function ProjectCard({ project, variant = 'home' }) {
  const { reduced } = useMotion()
  const destination = variant === 'home'
    ? `/projects#${project.slug}`
    : `/contact?service=${encodeURIComponent(project.service)}`

  // Liquid image distortion: #warp / #dm are defined in GooFilters
  const onEnter = (e) => {
    if (reduced) return
    e.currentTarget.querySelector('.pvi').style.filter = 'url(#warp)'
    gsap.to('#dm', { attr: { scale: 36 }, duration: 0.6, overwrite: true })
  }
  const onLeave = (e) => {
    const visual = e.currentTarget.querySelector('.pvi')
    gsap.to('#dm', { attr: { scale: 0 }, duration: 0.6, overwrite: true, onComplete: () => { visual.style.filter = '' } })
  }

  return (
    <Reveal as="article" id={project.slug} className="pc fd" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <div className="pv">
        <div className="pvi">
          <ProjectArtwork project={project} />
        </div>
      </div>
      <div className="pi">
        <small>{projectCardCopy.projectLabel} {project.n} · {project.brand}</small>
        <h3>{project.title}</h3>
        <p>{project.desc}</p>
        <ul className="tg">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <Link to={destination}>{variant === 'home' ? projectCardCopy.homeAction : projectCardCopy.projectAction}</Link>
      </div>
    </Reveal>
  )
}
