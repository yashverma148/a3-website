import Reveal from './Reveal.jsx'

// Typography effect: Word Stagger + Blur In
export default function WordStagger({ text, as = 'p', className = '' }) {
  return (
    <Reveal as={as} className={`ws ${className}`}>
      {text.split(' ').map((word, i) => (
        <span key={i} style={{ transitionDelay: `${i * 22}ms` }}>
          {word}{' '}
        </span>
      ))}
    </Reveal>
  )
}
