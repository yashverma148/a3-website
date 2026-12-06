import { categories } from '../../data/content.js'

export default function Marquee() {
  const items = [...categories, ...categories] // doubled for a seamless loop
  return (
    <div className="mq" aria-hidden="true">
      <div>
        {items.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
    </div>
  )
}
