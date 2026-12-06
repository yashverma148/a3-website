import { usePageTitle } from '../hooks/usePageTitle.js'
import Projects from '../components/sections/Projects.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { projectsCta, projectsMeta } from '../data/projects.js'

export default function ProjectsPage() {
  usePageTitle(projectsMeta.title, projectsMeta.description)
  return (
    <>
      <Projects showLink={false} fullPage />
      <CtaBanner content={projectsCta} />
    </>
  )
}
