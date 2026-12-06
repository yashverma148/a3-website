const marks = {
  medical: <><rect x="17" y="12" width="30" height="40" rx="5" /><path d="M32 21v16M24 29h16M24 43h16" /></>,
  factory: <><path d="M12 50V25l15 9V23l15 11V16h10v34z" /><path d="M20 42h5M34 42h5M46 42h2" /></>,
  attendance: <><circle cx="32" cy="21" r="9" /><path d="M16 52a16 16 0 0 1 32 0M42 37l5 5 9-11" /></>,
  store: <><path d="M14 25h36l-4-13H18zM18 25v28h28V25M25 53V38h14v15" /><path d="M14 25a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0" /></>,
  education: <><path d="m8 23 24-12 24 12-24 12zM17 28v13c8 7 22 7 30 0V28M55 23v17" /><circle cx="55" cy="44" r="3" /></>,
  corporate: <><path d="M13 53V21l19-9 19 9v32M8 53h48M23 28h5M36 28h5M23 38h5M36 38h5M28 53V44h8v9" /></>,
  workflow: <><circle cx="17" cy="18" r="7" /><circle cx="47" cy="18" r="7" /><circle cx="32" cy="46" r="7" /><path d="m23 21 6 17m12-17-6 17M24 18h16" /></>,
  academic: <><path d="m7 24 25-13 25 13-25 13zM16 29v13c9 7 23 7 32 0V29M57 24v17" /><path d="M26 50h12" /></>,
}

export default function ProjectArtwork({ project }) {
  return (
    <div
      className={`project-artwork art-${project.artwork}`}
      role="img"
      aria-label={`Concept illustration for ${project.title}`}
    >
      <div className="art-glow" />
      <div className="art-window">
        <div className="art-window-bar" aria-hidden="true">
          <i /><i /><i />
          <span />
        </div>
        <div className="art-window-body">
          <div className="art-rail" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="art-dashboard">
            <div className="art-heading" aria-hidden="true"><i /><i /></div>
            <div className="art-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64">{marks[project.artwork]}</svg>
            </div>
            <div className="art-metrics" aria-hidden="true"><i /><i /><i /></div>
            <div className="art-chart" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
