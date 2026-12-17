import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, rupees } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function Cart() {
  const { cart, setQuantity, clear, user, logout } = useStore()
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()

  if (cart.length === 0)
    return <p className="note">Your basket is empty. <Link to="/">Find something in the shop</Link></p>

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  async function placeOrder(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await api('/orders', {
        method: 'POST',
        body: { address, items: cart.map((i) => ({ productId: i.id, quantity: i.quantity })) },
      })
      clear()
      navigate('/orders', { state: { placed: true } })
    } catch (err) {
      if (err.status === 401) {
        logout()
        navigate('/login', { state: { from: '/cart' } })
      } else {
        setError(err.message)
        setBusy(false)
      }
    }
  }

  return (
    <div className="cart">
      <div>
        <h1>Your basket</h1>
        {cart.map((i) => (
          <div key={i.id} className="line">
            <div className="arch small"><img src={i.image} alt="" /></div>
            <div className="grow">
              <h3>{i.name}</h3>
              <span>{rupees(i.price)} each</span>
            </div>
            <div className="qty">
              <button onClick={() => setQuantity(i.id, i.quantity - 1)} aria-label={`Remove one ${i.name}`}>−</button>
              <span>{i.quantity}</span>
              <button onClick={() => setQuantity(i.id, i.quantity + 1)} disabled={i.quantity >= i.stock} aria-label={`Add one ${i.name}`}>+</button>
            </div>
          </div>
        ))}
      </div>
      <aside className="panel">
        <div className="row"><span>Total</span><span className="price big">{rupees(total)}</span></div>
        {user ? (
          <form onSubmit={placeOrder}>
            <label>Delivery address
              <textarea required maxLength="300" rows="3" value={address} onChange={(e) => setAddress(e.target.value)} />
            </label>
            <p>You pay cash when it arrives.</p>
            {error && <p className="error">{error}</p>}
            <button className="btn wide" disabled={busy}>
              {busy ? <Loader inline label="Placing order…" /> : 'Place order'}
            </button>
          </form>
        ) : (
          <>
            <p>Log in to place your order. Your basket will stay as it is.</p>
            <Link className="btn wide" to="/login" state={{ from: '/cart' }}>Log in to order</Link>
          </>
        )}
      </aside>
    </div>
  )
}
