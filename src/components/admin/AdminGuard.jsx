import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase.js'

export default function AdminGuard({ children }) {
  const [state, setState] = useState(supabase ? 'checking' : 'unconfigured')

  useEffect(() => {
    if (!supabase) return undefined

    let active = true
    supabase.auth.getUser()
      .then(({ data, error }) => {
        if (!active) return
        if (error || !data.user) {
          setState('unauthenticated')
        } else if (data.user.app_metadata?.role === 'admin') {
          setState('authorized')
        } else {
          setState('forbidden')
        }
      })
      .catch(() => {
        if (active) setState('error')
      })

    return () => {
      active = false
    }
  }, [])

  if (state === 'unauthenticated') return <Navigate to="/admin/login" replace />
  if (state === 'forbidden') return <Navigate to="/admin/login?reason=unauthorized" replace />
  if (state === 'unconfigured') {
    return (
      <main className="admin-screen">
        <section className="admin-notice" role="alert">
          <h1>Admin setup required</h1>
          <p>Configure Supabase and apply the inquiry schema before opening the admin panel.</p>
        </section>
      </main>
    )
  }
  if (state === 'error') {
    return (
      <main className="admin-screen">
        <section className="admin-notice" role="alert">
          <h1>Could not verify your session</h1>
          <p>Check your connection and sign in again.</p>
        </section>
      </main>
    )
  }
  if (state !== 'authorized') {
    return <main className="admin-screen"><p role="status">Verifying admin session…</p></main>
  }

  return children
}
