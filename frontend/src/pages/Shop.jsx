import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, rupees } from '../api'
import { useStore } from '../store'
import Loader from '../components/Loader'

export default function Shop() {
  const [products, setProducts] = useState(null)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const { cart, add } = useStore()

  useEffect(() => {
    api('/products').then(setProducts).catch((e) => setError(e.message))
  }, [])

  if (error) return <p className="note error">{error}</p>
  if (!products) return <Loader label="Loading the shop…" />

  const categories = ['All', ...new Set(products.map((p) => p.category))]
  const shown = products.filter((p) =>
    (category === 'All' || p.category === category) &&
    (p.name + p.description).toLowerCase().includes(search.trim().toLowerCase()))

  return (
    <>
      <section className="hero">
        <h1>Small things for student life.</h1>
        <p>Desk, bag, kitchen and room. Fill your tokri, pay on delivery.</p>
      </section>
      <div className="filters">
        {categories.map((c) => (
          <button key={c} className={c === category ? 'chip on' : 'chip'} onClick={() => setCategory(c)}>{c}</button>
        ))}
        <input type="search" placeholder="Search products" aria-label="Search products"
          value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {shown.length === 0 && <p className="note">No products match. Try another word or category.</p>}
      <div className="grid">
        {shown.map((p) => {
          const inCart = cart.find((i) => i.id === p.id)?.quantity || 0
          return (
            <article key={p.id} className="product">
              <Link to={`/products/${p.id}`}>
                <div className="arch"><img src={p.image} alt="" /></div>
                <h3>{p.name}</h3>
              </Link>
              <div className="row">
                <span className="price">{rupees(p.price)}</span>
                <button className="btn" disabled={inCart >= p.stock} onClick={() => add(p)}>
                  {p.stock === 0 ? 'Sold out' : inCart >= p.stock ? 'All in basket' : inCart ? `Add (${inCart})` : 'Add'}
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
