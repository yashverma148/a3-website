import Reveal from './Reveal.jsx'
import WordStagger from './WordStagger.jsx'

// Label (Tracking Expand) + heading (Mask Rise) + optional intro text (Word Stagger)
export default function SectionHead({ label, title, text, children }) {
  return (
    <>
      <Reveal as="p" className="lab">{label}</Reveal>
      <Reveal as="h2">
        <span className="mr"><span>{title}</span></span>
      </Reveal>
      {text && <WordStagger text={text} className="lead" />}
      {children}
    </>
  )
}
