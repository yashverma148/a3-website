import { stats } from '../../data/content.js'
import CountUp from '../ui/CountUp.jsx'

export default function Stats() {
  return (
    <section className="sec">
      <div className="wrap st">
        {stats.map((s) => (
          <div key={s.label}>
            <CountUp to={s.to} suffix={s.suffix} />
            <small>{s.label}</small>
          </div>
        ))}
      </div>
    </section>
  )
}
