import { createContext, useCallback, useContext, useState } from 'react'

const MotionCtx = createContext({ reduced: false, toggle: () => {} })

// "reduced" starts from the OS setting (prefers-reduced-motion) or the saved choice.
// The class is set in index.html before first paint; we only read it here.
export function MotionProvider({ children }) {
  const [reduced, setReduced] = useState(() => document.documentElement.classList.contains('rm'))

  const toggle = useCallback(() => {
    const next = !reduced
    try { localStorage.setItem('a3m', next ? 'reduce' : 'full') } catch (e) { /* storage blocked */ }
    document.documentElement.classList.toggle('rm', next)
    setReduced(next)
  }, [reduced])

  return <MotionCtx.Provider value={{ reduced, toggle }}>{children}</MotionCtx.Provider>
}

export const useMotion = () => useContext(MotionCtx)
