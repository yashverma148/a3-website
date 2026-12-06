import { useEffect, useState } from 'react'

// Typography effect: Scramble Decode
export function useScramble(text, enabled = true) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!enabled) {
      setOut(text)
      return undefined
    }
    const chars = '#%&@*+=?/<>'
    let frame = 0
    const id = setInterval(() => {
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < frame / 2 ? ch : chars[(Math.random() * chars.length) | 0]))
          .join('')
      )
      if (++frame > text.length * 2) {
        setOut(text)
        clearInterval(id)
      }
    }, 32)
    return () => clearInterval(id)
  }, [text, enabled])

  return out
}
