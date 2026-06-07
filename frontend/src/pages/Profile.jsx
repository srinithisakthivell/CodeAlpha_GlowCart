import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { SKIN_QUIZ, LOCAL_PRODUCTS } from '../data'
import ProductCard from '../components/ProductCard'
import { useState } from 'react'
import ProductModal from '../components/ProductModal'
import Icon from '../components/Icon'
import './Profile.css'

export default function Profile() {
  const nav = useNavigate()
  const { user, cart, wishlist, dispatch, showToast } = useCart()
  const [selected, setSelected] = useState(null)
  const [tab, setTab] = useState('overview')

  if (!user) {
    return (
      <div className="profile-unauth page-enter">
        <div className="profile-unauth-icon">👤</div>
        <h2>Sign in to view your profile</h2>
        <p>Access your orders, wishlist, and personalised recommendations.</p>
        <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem',justifyContent:'center'}}>
          <button className="btn-primary" onClick={() => nav('/login')}>Sign In</button>
          <button className="btn-outline" onClick={() => nav('/register')}>Create Account</button>
        </div>
      </div>
    )
  }

  const recs = user.skinType
    ? LOCAL_PRODUCTS.filter(p => SKIN_QUIZ[user.skinType]?.ids.includes(p._id))
    : LOCAL_PRODUCTS.slice(0, 4)

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    showToast('Logged out successfully')
    nav('/')
  }

  const MOCK_ORDERS = [
    { id: 'ORD-2025-001', date: '12 May 2025', status: 'Delivered', total: 2097, items: 3 },
    { id: 'ORD-2025-002', date: '28 Apr 2025', status: 'Delivered', total: 1198, items: 2 },
  ]

  return (
    <div className="profile-page page-enter">
      {/* BANNER */}
      <div className="profile-banner">
        <div className="section-wrap">
          <div className="profile-banner-inner">
            <div className="profile-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div>
              <div className="profile-welcome">Welcome back,</div>
              <div className="profile-name">{user.name} ✨</div>
              <div className="profile-tags">
                {user.skinType  && <span className="profile-tag skin">{user.skinType} Skin</span>}
                {user.concern   && <span className="profile-tag concern">{user.concern}</span>}
                <span className="profile-tag email"><Icon name="user" size={12}/> {user.email}</span>
              </div>
            </div>
            <button className="profile-logout" onClick={logout}>
              <Icon name="log-out" size={16}/> Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="section-wrap">
        <div className="profile-stats">
          {[
            { num: MOCK_ORDERS.length, label: 'Orders Placed' },
            { num: cart.reduce((s,i)=>s+i.qty,0), label: 'Items in Cart' },
            { num: wishlist.length, label: 'Wishlisted' },
            { num: `₹${MOCK_ORDERS.reduce((s,o)=>s+o.total,0)}`, label: 'Total Spent' },
          ].map(s => (
            <div key={s.label} className="profile-stat">
              <div className="profile-stat-num">{s.num}</div>
              <div className="profile-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* TABS */}
        <div className="profile-tabs">
          {[['overview','Overview'],['orders','My Orders'],['recommendations','For You']].map(([k,l]) => (
            <button key={k} className={`profile-tab ${tab===k?'active':''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div className="profile-section fade-in">
            <div className="profile-info-grid">
              <div className="profile-info-card">
                <div className="pic-title">Account Details</div>
                <div className="pic-row"><span>Name</span><strong>{user.name}</strong></div>
                <div className="pic-row"><span>Email</span><strong>{user.email}</strong></div>
                <div className="pic-row"><span>Skin Type</span><strong>{user.skinType || 'Not set'}</strong></div>
                <div className="pic-row"><span>Concern</span><strong>{user.concern || 'Not set'}</strong></div>
              </div>
              <div className="profile-info-card">
                <div className="pic-title">Recent Order</div>
                {MOCK_ORDERS.slice(0,1).map(o => (
                  <div key={o.id}>
                    <div className="pic-row"><span>Order ID</span><strong>{o.id}</strong></div>
                    <div className="pic-row"><span>Date</span><strong>{o.date}</strong></div>
                    <div className="pic-row"><span>Status</span><strong style={{color:'#22a87a'}}>{o.status} ✓</strong></div>
                    <div className="pic-row"><span>Total</span><strong>₹{o.total}</strong></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div className="orders-list fade-in">
            {MOCK_ORDERS.map(o => (
              <div key={o.id} className="order-card">
                <div className="order-top">
                  <div>
                    <div className="order-id">{o.id}</div>
                    <div className="order-date">{o.date} · {o.items} items</div>
                  </div>
                  <div className="order-right">
                    <span className={`order-status ${o.status.toLowerCase()}`}>{o.status}</span>
                    <span className="order-total">₹{o.total}</span>
                  </div>
                </div>
                <div className="order-actions">
                  <button className="btn-outline" style={{fontSize:'0.8rem',padding:'6px 14px'}}>View Details</button>
                  <button className="btn-outline" style={{fontSize:'0.8rem',padding:'6px 14px'}}>
                    <Icon name="refresh" size={13}/> Reorder
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RECOMMENDATIONS */}
        {tab === 'recommendations' && (
          <div className="profile-section fade-in">
            <div className="profile-recs-header">
              <Icon name="sparkle" size={18}/>
              {user.skinType
                ? `Products picked for your ${user.skinType} skin`
                : 'Top picks for you'}
            </div>
            <div className="profile-recs-grid">
              {recs.map(p => <ProductCard key={p._id} product={p} onClick={setSelected}/>)}
            </div>
          </div>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
    </div>
  )
}
