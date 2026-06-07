import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import CartPanel from './components/CartPanel'
import Toast from './components/Toast'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Quiz from './pages/Quiz'
import Wishlist from './pages/Wishlist'
import { Login, Register } from './pages/Auth'
import Profile from './pages/Profile'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'

const AUTH_PATHS = ['/login', '/register']

function AppInner() {
  const [cartOpen, setCartOpen] = useState(false)
  const loc = useLocation()
  const isAuth = AUTH_PATHS.includes(loc.pathname)

  return (
    <>
      {!isAuth && <Navbar onCartOpen={() => setCartOpen(true)} />}
      <main style={!isAuth ? { paddingTop: '86px' } : {}}>
        <Routes>
          <Route path="/"              element={<Home />} />
          <Route path="/shop"          element={<Shop />} />
          <Route path="/quiz"          element={<Quiz />} />
          <Route path="/wishlist"      element={<Wishlist />} />
          <Route path="/login"         element={<Login />} />
          <Route path="/register"      element={<Register />} />
          <Route path="/profile"       element={<Profile />} />
          <Route path="/checkout"      element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </main>
      {cartOpen && <CartPanel onClose={() => setCartOpen(false)} />}
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <AppInner />
    </CartProvider>
  )
}
