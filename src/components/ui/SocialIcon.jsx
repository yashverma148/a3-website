const iconPaths = {
  whatsapp: (
    <>
      <path d="M20.2 11.6a8.5 8.5 0 0 1-12.6 7.5L4 20l1-3.5a8.5 8.5 0 1 1 15.2-4.9Z" />
      <path d="M9 8.4c.3-.5.6-.5 1-.1l1.2 1.5c.2.3.2.6 0 .9l-.6.7c.7 1.4 1.7 2.4 3.1 3l.7-.7c.2-.2.6-.3.9-.1l1.5.8c.4.2.5.6.3 1-.4.8-1.1 1.2-2 1.2-3.2-.2-7.3-4.1-7.5-7.3 0-.4.5-1 1.4-.9Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <circle cx="17.5" cy="6.8" r=".7" fill="currentColor" stroke="none" />
    </>
  ),
}

export default function SocialIcon({ name }) {
  const paths = iconPaths[name]
  if (!paths) throw new Error(`Unknown social icon: ${name}`)

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {paths}
    </svg>
  )
}
