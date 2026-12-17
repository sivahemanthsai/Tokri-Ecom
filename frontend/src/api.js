// One small helper for every REST call. Adds the JWT and turns errors into messages.
// Uses VITE_API_URL in production (e.g. Netlify) and falls back to Vite's /api proxy locally.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export async function api(path, { method = 'GET', body } = {}) {
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  let res
  try {
    res = await fetch(API_BASE + '/api' + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(user && !path.startsWith('/auth') && { Authorization: 'Bearer ' + user.token }),
      },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Check your connection.')
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(
      data?.message ||
        (res.status === 401 ? 'Please log in again.' : 'Something went wrong. Is the backend running?'),
    )
    err.status = res.status
    throw err
  }
  return data
}

export const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN')
