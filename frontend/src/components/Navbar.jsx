import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
import './Navbar.css'

export default function Navbar({ onCartOpen }) {
  const nav = useNavigate()
  const loc = useLocation()
  const { cartCount, user } = useCart()
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQ, setSearchQ]     = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/',        label: 'Home'     },
    { to: '/shop',    label: 'Shop'     },
    { to: '/quiz',    label: 'Skin Quiz'},
    { to: '/wishlist',label: 'Wishlist' },
  ]

  const isActive = (to) => to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(to)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQ.trim()) { nav(`/shop?q=${encodeURIComponent(searchQ)}`); setSearchOpen(false); setSearchQ('') }
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo" onClick={() => nav('/')}>
          Glow<span>Cart</span> 💄
        </div>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(l => (
            <button key={l.to} className={`nav-link ${isActive(l.to) ? 'active' : ''}`}
              onClick={() => { nav(l.to); setMenuOpen(false) }}>
              {l.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
            <Icon name="search" size={20} />
          </button>
          <button className="icon-btn" onClick={() => nav(user ? '/profile' : '/login')} aria-label="Account">
            <Icon name="user" size={20} />
            {user && <span className="online-dot" />}
          </button>
          <button className="icon-btn cart-btn" onClick={onCartOpen} aria-label="Cart">
            <Icon name="cart" size={20} />
            {cartCount > 0 && <span className="cart-badge" key={cartCount}>{cartCount}</span>}
          </button>
          <button className="icon-btn hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <Icon name={menuOpen ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </nav>

      {searchOpen && (
        <div className="search-bar fade-in">
          <form className="search-form" onSubmit={handleSearch}>
            <Icon name="search" size={18} />
            <input
              autoFocus
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="Search products, brands, ingredients…"
            />
          </form>
          <button className="icon-btn" onClick={() => setSearchOpen(false)}><Icon name="x" size={20} /></button>
        </div>
      )}
    </>
  )
}
