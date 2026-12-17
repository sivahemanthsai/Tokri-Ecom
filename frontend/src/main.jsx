import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import '@fontsource-variable/bricolage-grotesque'
import './styles.css'
import { StoreProvider, useStore } from './store'
import Shop from './pages/Shop'
import ProductPage from './pages/ProductPage'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import Orders from './pages/Orders'
import Account from './pages/Account'

function Header() {
  const { user, logout, cart } = useStore()
  const count = cart.reduce((n, i) => n + i.quantity, 0)
  return (
    <header>
      <Link to="/" className="logo">tokri</Link>
      <nav>
        <NavLink to="/" end>Shop</NavLink>
        {user && <NavLink to="/orders">My orders</NavLink>}
        {user && <NavLink to="/account">Account</NavLink>}
        {user ? <button className="link" onClick={logout}>Log out</button> : <NavLink to="/login">Log in</NavLink>}
        <NavLink to="/cart" className="basket">Basket <b>{count}</b></NavLink>
      </nav>
    </header>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/products/:id" element={<ProductPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Auth key="login" mode="login" />} />
            <Route path="/register" element={<Auth key="register" mode="register" />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/account" element={<Account />} />
            <Route path="*" element={<p className="note">This page doesn't exist. <Link to="/">Back to the shop</Link></p>} />
          </Routes>
        </main>
        <footer>A student project built with React, Spring Boot and PostgreSQL.</footer>
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
