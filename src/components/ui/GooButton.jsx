import { Link } from 'react-router-dom'

// Gooey hover button. Pass `to` for in-app routes or `href` for external / mailto links.
export default function GooButton({ to, href, small = false, external = false, className = '', children, ...rest }) {
  const cls = ['btn', small ? 'sm' : '', className].filter(Boolean).join(' ')
  const inner = (
    <>
      <span className="g"><i /><i /><i /></span>
      <b>{children}</b>
    </>
  )
  if (to) {
    return <Link className={cls} to={to} {...rest}>{inner}</Link>
  }
  return (
    <a className={cls} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {inner}
    </a>
  )
}
