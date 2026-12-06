import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(
    new URLSearchParams(location.search).get('reason') === 'unauthorized'
      ? 'This account does not have admin access.'
      : ''
  )
  const [busy, setBusy] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!supabase) {
      setError('Admin login is not configured yet. Add the Supabase environment variables and apply the database schema.')
      return
    }

    setBusy(true)
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (signInError) {
        setError('Sign-in failed. Check your email and password.')
        return
      }

      const { data, error: userError } = await supabase.auth.getUser()
      if (userError || !data.user) {
        await supabase.auth.signOut()
        setError('Could not verify this account. Please try again.')
        return
      }
      if (data.user.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut()
        setError('This account does not have admin access.')
        return
      }

      navigate('/admin/inquiries', { replace: true })
    } catch {
      setError('Could not sign in right now. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="admin-screen">
      <section className="admin-login-card">
        <Link className="admin-back-link" to="/">← Back to A3 website</Link>
        <span className="admin-eyebrow">A3 PRIVATE AREA</span>
        <h1>Admin sign in</h1>
        <p>Sign in with an authorized account to view website inquiries.</p>
        {!supabase && (
          <p className="admin-inline-notice" role="status">
            Admin setup is incomplete. Follow the Supabase setup steps in README.md.
          </p>
        )}
        <form onSubmit={submit}>
          <label>
            Email
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error && <p className="admin-error" role="alert">{error}</p>}
          <button className="admin-primary-button" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="admin-security-note">Access is limited to accounts explicitly assigned the admin role.</p>
      </section>
    </main>
  )
}
