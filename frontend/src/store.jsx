import { createContext, useContext, useEffect, useState } from 'react'

const StoreContext = createContext()
export const useStore = () => useContext(StoreContext)

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

// Global state: the logged-in user and the cart. Both survive a page refresh.
export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load('user', null))
  const [cart, setCart] = useState(() => load('cart', []))

  useEffect(() => { localStorage.setItem('cart', JSON.stringify(cart)) }, [cart])

  const login = (data) => {
    localStorage.setItem('user', JSON.stringify(data))
    setUser(data)
  }
  const updateUser = (patch) => setUser((prev) => {
    if (!prev) return prev
    const next = { ...prev, ...patch }
    localStorage.setItem('user', JSON.stringify(next))
    return next
  })
  const logout = () => {
    localStorage.removeItem('user')
    setUser(null)
  }

  const add = (p) => setCart((c) => {
    const found = c.find((i) => i.id === p.id)
    if (!found) return p.stock > 0 ? [...c, { ...p, quantity: 1 }] : c
    return c.map((i) => (i.id === p.id ? { ...i, quantity: Math.min(i.quantity + 1, p.stock) } : i))
  })
  const setQuantity = (id, q) => setCart((c) =>
    q < 1 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, quantity: Math.min(q, i.stock) } : i)))
  const clear = () => setCart([])

  return (
    <StoreContext.Provider value={{ user, login, updateUser, logout, cart, add, setQuantity, clear }}>
      {children}
    </StoreContext.Provider>
  )
}
