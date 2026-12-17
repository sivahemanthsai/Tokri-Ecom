import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { api, rupees } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function Orders() {
  const { user, logout } = useStore()
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')
  const { state } = useLocation()

  useEffect(() => {
    if (!user) return
    api('/orders').then(setOrders).catch((e) => (e.status === 401 ? logout() : setError(e.message)))
  }, [user])

  if (!user) return <Navigate to="/login" replace state={{ from: '/orders' }} />
  if (error) return <p className="note error">{error}</p>
  if (!orders) return <Loader label="Loading your orders…" />

  return (
    <div className="orders">
      <h1>My orders</h1>
      {state?.placed && <p className="success">Order placed. Thank you, {user.name}!</p>}
      {orders.length === 0 && <p className="note">No orders yet. <Link to="/">Find something in the shop</Link></p>}
      {orders.map((o) => (
        <section key={o.id} className="panel order">
          <div className="row">
            <h3>Order #{o.id}</h3>
            <span>{new Date(o.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
          </div>
          {o.items.map((i, n) => (
            <div key={n} className="row item">
              <span>{i.quantity} × {i.name}</span><span>{rupees(i.price * i.quantity)}</span>
            </div>
          ))}
          <div className="row sum"><span>Total</span><span className="price">{rupees(o.total)}</span></div>
          <small>Delivering to {o.address}</small>
        </section>
      ))}
    </div>
  )
}
