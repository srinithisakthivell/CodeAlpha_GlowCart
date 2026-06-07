import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { MOCK_REVIEWS } from '../data'
import Icon from './Icon'
import './ProductModal.css'

const pct = (p, m) => Math.round(((m - p) / m) * 100)

export default function ProductModal({ product, onClose }) {
  const { wishlist, dispatch, showToast } = useCart()
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('desc')
  const wished  = wishlist.includes(product._id)
  const disc    = pct(product.price, product.mrp)
  const reviews = MOCK_REVIEWS[product._id] || []

  const addCart = () => {
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_CART', product })
    showToast(`✓ ${qty}x ${product.name.substring(0, 22)}… added!`)
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><Icon name="x" size={18}/></button>

        <div className="modal-grid">
          {/* LEFT — IMAGE */}
          <div className="modal-img-col">
            <img src={product.image} alt={product.name} />
            {product.badge && <span className="modal-badge-img">{product.badge}</span>}
          </div>

          {/* RIGHT — INFO */}
          <div className="modal-info-col">
            <div className="modal-brand">{product.brand}</div>
            <h2 className="modal-name">{product.name}</h2>

            <div className="modal-stars">
              <span>{'★'.repeat(Math.floor(product.rating))}</span>
              <strong>{product.rating}</strong>
              <span className="modal-rcount">({product.numReviews} reviews)</span>
            </div>

            <div className="modal-price-row">
              <span className="modal-price">₹{product.price}</span>
              <span className="modal-mrp">₹{product.mrp}</span>
              {disc > 0 && <span className="modal-save">Save {disc}%</span>}
            </div>

            {/* TABS */}
            <div className="modal-tabs">
              {['desc','ingredients','reviews'].map(t => (
                <button key={t} className={`modal-tab ${tab===t?'active':''}`} onClick={() => setTab(t)}>
                  {t === 'desc' ? 'Description' : t === 'ingredients' ? 'Ingredients' : `Reviews (${reviews.length})`}
                </button>
              ))}
            </div>
            <div className="modal-tab-content">
              {tab === 'desc' && (
                <>
                  <p className="modal-desc">{product.description}</p>
                  {product.skinTypes?.[0] !== 'All' && (
                    <div className="modal-tags-row">
                      <span className="modal-tag-label">Best for:</span>
                      {product.skinTypes?.map(s => <span key={s} className="modal-tag">{s} Skin</span>)}
                    </div>
                  )}
                </>
              )}
              {tab === 'ingredients' && (
                <div className="modal-ingredients">
                  {(product.ingredients || []).map(ing => (
                    <span key={ing} className="modal-tag ing-tag">{ing}</span>
                  ))}
                </div>
              )}
              {tab === 'reviews' && (
                reviews.length === 0
                  ? <p style={{color:'var(--text-muted)',fontSize:'0.88rem'}}>No reviews yet. Be the first!</p>
                  : reviews.map((r, i) => (
                    <div key={i} className="modal-review">
                      <div className="modal-review-head">
                        <div className="modal-review-avatar">{r.name[0]}</div>
                        <div>
                          <div className="modal-review-name">{r.name}</div>
                          <div className="modal-review-stars">{'★'.repeat(r.stars)} <span>{r.date}</span></div>
                        </div>
                      </div>
                      <p className="modal-review-text">{r.text}</p>
                    </div>
                  ))
              )}
            </div>

            {/* QTY + ACTIONS */}
            <div className="modal-qty-row">
              <div className="modal-qty">
                <button onClick={() => setQty(q => Math.max(1,q-1))}><Icon name="minus" size={14}/></button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q+1)}><Icon name="plus" size={14}/></button>
              </div>
              <span className="modal-subtotal">₹{product.price * qty}</span>
            </div>

            <div className="modal-actions">
              <button className="btn-primary modal-add-btn" onClick={addCart}>
                <Icon name="cart" size={16}/> Add to Cart
              </button>
              <button
                className={`modal-wish-btn ${wished?'wished':''}`}
                onClick={() => { dispatch({type:'TOGGLE_WISH',id:product._id}); showToast(wished?'Removed from wishlist':'❤️ Saved to wishlist') }}
                aria-label="Wishlist"
              >
                <Icon name={wished?'heart-fill':'heart'} size={20}/>
              </button>
            </div>

            <div className="modal-perks">
              {[['truck','Free shipping on ₹999+'], ['shield','100% Authentic'], ['refresh','Easy 7-day returns']].map(([icon,text]) => (
                <div key={text} className="modal-perk"><Icon name={icon} size={15}/> {text}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
