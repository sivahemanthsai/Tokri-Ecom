import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { api } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function Auth({ mode }) {
  const isLogin = mode === 'login'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const { login } = useStore()
  const navigate = useNavigate()
  const { state } = useLocation()
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      login(await api('/auth/' + mode, { method: 'POST', body: form }))
      navigate(state?.from || '/', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <form className="auth panel" onSubmit={submit}>
      <h1>{isLogin ? 'Log in' : 'Create an account'}</h1>
      {!isLogin && (
        <label>Name<input name="name" required value={form.name} onChange={change} /></label>
      )}
      <label>Email<input name="email" type="email" required value={form.email} onChange={change} /></label>
      <label>Password<input name="password" type="password" required minLength={isLogin ? 1 : 6} value={form.password} onChange={change} /></label>
      {error && <p className="error">{error}</p>}
      <button className="btn wide" disabled={busy}>
        {busy ? <Loader inline label={isLogin ? 'Logging in…' : 'Creating account…'} /> : isLogin ? 'Log in' : 'Create account'}
      </button>
      <p>
        {isLogin ? 'New here? ' : 'Already have an account? '}
        <Link to={isLogin ? '/register' : '/login'} state={state}>{isLogin ? 'Create an account' : 'Log in'}</Link>
      </p>
    </form>
  )
}
