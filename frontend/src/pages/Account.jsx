import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { api, rupees } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function Account() {
  const { user, updateUser, logout } = useStore()
  const [account, setAccount] = useState(null)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!user?.token) return
    api('/account')
      .then((data) => {
        setAccount(data)
        setName(data.name)
      })
      .catch((e) => (e.status === 401 ? logout() : setError(e.message)))
  }, [user?.token])

  if (!user) return <Navigate to="/login" replace state={{ from: '/account' }} />
  if (error && !account) return <p className="note error">{error}</p>
  if (!account) return <Loader label="Loading your account…" />

  const initials = account.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'U'

  async function saveProfile(e) {
    e.preventDefault()
    setError('')
    setSaved(false)
    setBusy(true)
    try {
      const updated = await api('/account', { method: 'PUT', body: { name } })
      setAccount(updated)
      setName(updated.name)
      updateUser({ name: updated.name })
      setSaved(true)
    } catch (err) {
      if (err.status === 401) {
        logout()
      } else {
        setError(err.message)
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="account">
      <section className="panel account-card">
        <div className="account-head">
          <div className="avatar" aria-hidden="true">{initials}</div>
          <div>
            <h1>{account.name}</h1>
            <p className="muted">{account.email}</p>
            <small className="badge">Account #{account.id}</small>
          </div>
        </div>

        <div className="stats">
          <div className="stat">
            <span>Orders placed</span>
            <b>{account.orderCount}</b>
          </div>
          <div className="stat">
            <span>Total spent</span>
            <b className="price">{rupees(account.totalSpent)}</b>
          </div>
        </div>

        <form onSubmit={saveProfile}>
          <label>
            Display name
            <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          {error && <p className="error">{error}</p>}
          {saved && <p className="success">Account name updated.</p>}
          <div className="row">
            <button className="btn" disabled={busy || name.trim() === account.name}>
              {busy ? <Loader inline label="Saving…" /> : 'Save changes'}
            </button>
            <Link to="/orders">View my orders</Link>
          </div>
        </form>
      </section>
    </div>
  )
}
