import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { useMotion } from '../../context/MotionContext.jsx'

// Typography effect: Number Count-up
export default function CountUp({ to, suffix = '' }) {
  const [ref, inView] = useInView()
  const { reduced } = useMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (reduced) {
      setValue(to)
      return undefined
    }
    if (!inView) return undefined
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min((t - t0) / 1700, 1)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, to])

  return (
    <b ref={ref}>
      {value}
      {suffix}
    </b>
  )
}
