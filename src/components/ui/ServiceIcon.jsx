// Each service has its own small looping SVG animation (see .a1 - .a6 in styles/services.css)
const ICONS = {
  web: (
    <>
      <rect x="6" y="10" width="52" height="44" rx="5" />
      <path d="M6 22h52" />
      <path className="a1" style={{ '--l': '60' }} d="M14 34h20M14 42h30" />
    </>
  ),
  app: (
    <>
      <rect x="19" y="5" width="26" height="54" rx="6" />
      <circle className="a2" cx="32" cy="32" r="7" />
    </>
  ),
  code: (
    <>
      <path d="M22 20 8 32l14 12M42 20l14 12-14 12" />
      <path className="a3" d="M36 18 28 46" />
    </>
  ),
  custom: (
    <>
      <circle cx="32" cy="32" r="10" />
      <circle className="a4" cx="32" cy="32" r="24" strokeDasharray="6 8" />
    </>
  ),
  design: (
    <>
      <circle cx="8" cy="48" r="3" />
      <path className="a5" style={{ '--l': '140' }} d="M8 48C20 8 28 56 40 20s14 20 16 24" />
    </>
  ),
  seo: (
    <g className="a6">
      <circle cx="27" cy="27" r="14" />
      <path d="M37 37l16 16" />
    </g>
  ),
  database: (
    <>
      <ellipse cx="32" cy="12" rx="22" ry="8" />
      <path d="M10 12v40c0 5 10 9 22 9s22-4 22-9V12" />
      <path className="a1" style={{ '--l': '45' }} d="M10 25c0 5 10 9 22 9s22-4 22-9M10 39c0 5 10 9 22 9s22-4 22-9" />
    </>
  ),
}

export default function ServiceIcon({ name }) {
  return (
    <svg className="ic" viewBox="0 0 64 64" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}
