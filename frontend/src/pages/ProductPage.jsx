import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, rupees } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function ProductPage() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [error, setError] = useState('')
  const { cart, add } = useStore()

  useEffect(() => {
    api('/products/' + id).then(setP).catch((e) => setError(e.message))
  }, [id])

  if (error) return <p className="note error">{error}</p>
  if (!p) return <Loader label="Loading product…" />
  const inCart = cart.find((i) => i.id === p.id)?.quantity || 0

  return (
    <div className="detail">
      <div className="arch"><img src={p.image} alt={p.name} /></div>
      <div>
        <Link to="/">Back to the shop</Link>
        <h1>{p.name}</h1>
        <p>{p.description}</p>
        <p className="price big">{rupees(p.price)}</p>
        <p>{p.stock === 0 ? 'Out of stock right now.' : `${p.stock} available.`}</p>
        <button className="btn" disabled={inCart >= p.stock} onClick={() => add(p)}>
          {p.stock === 0 ? 'Sold out' : inCart >= p.stock ? 'All in basket' : 'Add to basket'}
        </button>
        {inCart > 0 && <p>{inCart} in your basket. <Link to="/cart">Go to basket</Link></p>}
      </div>
    </div>
  )
}
