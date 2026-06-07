import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon'
import './CartPanel.css'

export default function CartPanel({ onClose }) {
  const { cart, cartTotal, dispatch } = useCart()
  const nav = useNavigate()
  const shipping = cartTotal > 999 ? 0 : 79
  const total = cartTotal + shipping

  const updateQty = (id, delta) => dispatch({ type: 'UPDATE_QTY', id, delta })
  const remove    = (id) => dispatch({ type: 'REMOVE_CART', id })

  return (
    <div className="cart-backdrop" onClick={onClose}>
      <aside className="cart-panel slide-right" onClick={e => e.stopPropagation()}>

        <header className="cart-header">
          <div className="cart-title">My Cart 🛍️
            {cart.length > 0 && <span className="cart-count-pill">{cart.reduce((s,i)=>s+i.qty,0)}</span>}
          </div>
          <button className="icon-btn" onClick={onClose}><Icon name="x" size={20} /></button>
        </header>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <div className="cart-empty-title">Your cart is empty</div>
              <p>Add some gorgeous products!</p>
              <button className="btn-primary" style={{marginTop:'1rem'}} onClick={onClose}>Browse Products</button>
            </div>
          ) : cart.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div className="cart-item-info">
                <div className="cart-item-brand">{item.brand}</div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-row">
                  <div className="qty-ctrl">
                    <button className="qty-btn" onClick={() => updateQty(item._id, -1)}>
                      <Icon name="minus" size={12} />
                    </button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateQty(item._id, 1)}>
                      <Icon name="plus" size={12} />
                    </button>
                  </div>
                  <span className="cart-item-price">₹{item.price * item.qty}</span>
                </div>
              </div>
              <button className="cart-remove" onClick={() => remove(item._id)} aria-label="Remove">
                <Icon name="trash" size={15} />
              </button>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <footer className="cart-footer">
            {cartTotal < 999 && (
              <div className="free-ship-bar">
                <div className="free-ship-text">
                  Add <strong>₹{999 - cartTotal}</strong> more for FREE shipping! 🎁
                </div>
                <div className="free-ship-track">
                  <div className="free-ship-fill" style={{ width: `${Math.min(100, (cartTotal/999)*100)}%` }} />
                </div>
              </div>
            )}

            <div className="cart-totals">
              <div className="cart-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
              <div className="cart-row">
                <span>Shipping</span>
                <span style={{color: shipping===0?'#22a87a':'inherit'}}>{shipping===0?'FREE 🎉':`₹${shipping}`}</span>
              </div>
              <div className="cart-row total-row">
                <span>Total</span><span>₹{total}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={() => { onClose(); nav('/checkout') }}>
              Proceed to Checkout →
            </button>
            <div className="secure-note">
              <Icon name="lock" size={13} /> Secure checkout · 100% safe
            </div>
          </footer>
        )}
      </aside>
    </div>
  )
}
