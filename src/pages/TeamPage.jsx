import { usePageTitle } from '../hooks/usePageTitle.js'
import Team from '../components/sections/Team.jsx'
import CtaBanner from '../components/sections/CtaBanner.jsx'
import { teamMeta } from '../data/team.js'

export default function TeamPage() {
  usePageTitle(teamMeta.title, teamMeta.description)
  return (
    <>
      <Team />
      <CtaBanner />
    </>
  )
}
