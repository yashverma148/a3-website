import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase.js'

const pageSize = 25
const statuses = ['new', 'in_progress', 'closed']
const statusNames = {
  new: 'New',
  in_progress: 'In progress',
  closed: 'Closed',
}
const columns = 'id,inquiry_type,name,email,phone,service,subject,message,experience,portfolio,status,created_at'

const safePortfolioUrl = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : ''
  } catch {
    return ''
  }
}

const formatDate = (value) => new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
}).format(new Date(value))

export default function AdminInquiriesPage() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(0)
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState('')

  const loadInquiries = useCallback(async (isActive) => {
    if (!supabase) {
      setError('Supabase is not configured. Follow the setup steps in README.md.')
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    try {
      let request = supabase
        .from('inquiries')
        .select(columns, { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(page * pageSize, (page + 1) * pageSize - 1)

      if (filter !== 'all') request = request.eq('status', filter)
      const { data, count, error: queryError } = await request
      if (queryError) throw queryError
      if (isActive()) {
        setRows(data || [])
        setTotal(count || 0)
      }
    } catch (loadError) {
      if (isActive()) setError(loadError.message || 'Could not load inquiries.')
    } finally {
      if (isActive()) setLoading(false)
    }
  }, [filter, page])

  useEffect(() => {
    let active = true
    loadInquiries(() => active)
    return () => {
      active = false
    }
  }, [loadInquiries])

  const changeStatus = async (id, status) => {
    if (!supabase) return
    setUpdating(id)
    setError('')
    try {
      const { error: updateError } = await supabase
        .from('inquiries')
        .update({ status })
        .eq('id', id)

      if (updateError) {
        setError(updateError.message || 'Could not update inquiry status.')
      } else {
        setRows((current) => current.map((row) => row.id === id ? { ...row, status } : row))
      }
    } catch (updateError) {
      setError(updateError.message || 'A network error prevented updating this inquiry.')
    } finally {
      setUpdating('')
    }
  }

  const signOut = async () => {
    if (!supabase) return
    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) {
        setError(signOutError.message || 'Could not sign out.')
        return
      }
      navigate('/admin/login', { replace: true })
    } catch (signOutError) {
      setError(signOutError.message || 'A network error prevented signing out.')
    }
  }

  const pageCount = Math.max(1, Math.ceil(total / pageSize))

  return (
    <main className="admin-screen admin-dashboard">
      <header className="admin-topbar">
        <div>
          <span className="admin-eyebrow">A3 PRIVATE AREA</span>
          <h1>Website inquiries</h1>
          <p>Contact requests and career applications, newest first.</p>
        </div>
        <div className="admin-topbar-actions">
          <Link to="/" className="admin-secondary-button">View website</Link>
          <button className="admin-secondary-button" type="button" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <section className="admin-inquiry-panel">
        <div className="admin-list-toolbar">
          <div>
            <h2>Inbox</h2>
            <p>{total} {total === 1 ? 'inquiry' : 'inquiries'}</p>
          </div>
          <label className="admin-filter">
            Status
            <select
              value={filter}
              onChange={(event) => {
                setFilter(event.target.value)
                setPage(0)
              }}
            >
              <option value="all">All statuses</option>
              {statuses.map((status) => <option key={status} value={status}>{statusNames[status]}</option>)}
            </select>
          </label>
        </div>

        {error && <p className="admin-error admin-page-error" role="alert">{error}</p>}
        {loading ? (
          <p className="admin-empty" role="status">Loading inquiries…</p>
        ) : rows.length ? (
          <div className="admin-inquiry-list">
            {rows.map((row) => (
              <article className="admin-inquiry-card" key={row.id}>
                <div className="admin-inquiry-heading">
                  <div>
                    <span className={`admin-kind admin-kind-${row.inquiry_type}`}>
                      {row.inquiry_type === 'career' ? 'Career application' : 'Contact inquiry'}
                    </span>
                    <h3>{row.name}</h3>
                    <time dateTime={row.created_at}>{formatDate(row.created_at)}</time>
                  </div>
                  <label className="admin-status-control">
                    Status
                    <select
                      value={row.status}
                      disabled={updating === row.id}
                      onChange={(event) => changeStatus(row.id, event.target.value)}
                      aria-label={`Status for ${row.name}`}
                    >
                      {statuses.map((status) => <option key={status} value={status}>{statusNames[status]}</option>)}
                    </select>
                  </label>
                </div>
                <div className="admin-inquiry-details">
                  <a href={`mailto:${row.email}`}>{row.email}</a>
                  {row.phone && <a href={`tel:${row.phone}`}>{row.phone}</a>}
                  {row.service && <span><b>{row.inquiry_type === 'career' ? 'Role' : 'Service'}:</b> {row.service}</span>}
                  {row.subject && <span><b>Subject:</b> {row.subject}</span>}
                  {row.experience && <span><b>Experience:</b> {row.experience}</span>}
                  {row.portfolio && safePortfolioUrl(row.portfolio) && (
                    <a href={safePortfolioUrl(row.portfolio)} target="_blank" rel="noopener noreferrer">Portfolio link</a>
                  )}
                  {row.portfolio && !safePortfolioUrl(row.portfolio) && <span><b>Portfolio:</b> {row.portfolio}</span>}
                </div>
                <p className="admin-inquiry-message">{row.message}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="admin-empty">No inquiries found for this status.</p>
        )}

        <div className="admin-pagination">
          <button
            className="admin-secondary-button"
            type="button"
            disabled={page === 0 || loading}
            onClick={() => setPage((current) => Math.max(0, current - 1))}
          >
            Previous
          </button>
          <span>Page {page + 1} of {pageCount}</span>
          <button
            className="admin-secondary-button"
            type="button"
            disabled={page + 1 >= pageCount || loading}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      </section>
    </main>
  )
}
