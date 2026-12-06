import { projectStats } from '../../data/projects.js'
import CountUp from '../ui/CountUp.jsx'

export default function ProjectStats() {
  return (
    <div className="st project-stats-grid">
      {projectStats.map((stat) => (
        <div key={stat.label}>
          <CountUp to={stat.to} suffix={stat.suffix} />
          <small>{stat.label}</small>
          <p>{stat.description}</p>
        </div>
      ))}
    </div>
  )
}
