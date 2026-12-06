import { useMotion } from '../../context/MotionContext.jsx'

// Lets visitors override their OS "reduce motion" setting
export default function MotionToggle() {
  const { reduced, toggle } = useMotion()
  return (
    <button className="mt" type="button" onClick={toggle} aria-label="Toggle animations">
      {reduced ? 'Motion: reduced (tap for full)' : 'Motion: full (tap to reduce)'}
    </button>
  )
}
