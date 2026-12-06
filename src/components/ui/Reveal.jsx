import { useInView } from '../../hooks/useInView.js'
import { useMotion } from '../../context/MotionContext.jsx'

// Wrapper that adds the "in" class once scrolled into view.
// All reveal typography effects (mask rise, blur in, zoom punch...) are CSS keyed off ".r.in".
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  const { reduced } = useMotion()
  const cls = ['r', className, inView || reduced ? 'in' : ''].filter(Boolean).join(' ')
  return (
    <Tag ref={ref} className={cls} {...rest}>
      {children}
    </Tag>
  )
}
