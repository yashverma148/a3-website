import { useEffect } from 'react'
import { useMotion } from '../../context/MotionContext.jsx'

// Subtle ripple on every click / tap
export default function Ripple() {
  const { reduced } = useMotion()
  useEffect(() => {
    if (reduced) return undefined
    const onDown = (e) => {
      const el = document.createElement('i')
      el.className = 'rp'
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
      document.body.appendChild(el)
      setTimeout(() => el.remove(), 700)
    }
    window.addEventListener('pointerdown', onDown)
    return () => window.removeEventListener('pointerdown', onDown)
  }, [reduced])
  return null
}
