import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contactFaq } from '../../data/contact.js'
import { useMotion } from '../../context/MotionContext.jsx'
import SectionHead from '../ui/SectionHead.jsx'
import Reveal from '../ui/Reveal.jsx'

function FaqItem({ item, index, reduced }) {
  const [open, setOpen] = useState(false)
  const panelId = `contact-faq-answer-${index}`
  const duration = reduced ? 0 : 0.35

  return (
    <Reveal as="article" className={`contact-faq-item${open ? ' is-open' : ''}`}>
      <button
        className="contact-faq-trigger"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{item.question}</span>
        <span className="contact-faq-icon" aria-hidden="true" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            className="contact-faq-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration, ease: [0.2, 0.8, 0.2, 1] }, opacity: { duration } }}
          >
            <p>{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Reveal>
  )
}

export default function ContactFaq() {
  const { reduced } = useMotion()

  return (
    <section className="sec alt">
      <div className="wrap">
        <SectionHead label={contactFaq.label} title={contactFaq.title} />
        <div className="contact-faq">
          {contactFaq.items.map((item, index) => (
            <FaqItem key={item.question} item={item} index={index} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  )
}
