import { useRef } from 'react'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
import './ProductCard.css'

const pct = (p, m) => Math.round(((m - p) / m) * 100)

export default function ProductCard({ product, onClick }) {
  const { cart, wishlist, dispatch, showToast } = useCart()
  const wished  = wishlist.includes(product._id)
  const inCart  = cart.find(i => i._id === product._id)
  const disc    = pct(product.price, product.mrp)
  const imgRef  = useRef(null)
  const cardRef = useRef(null)

  /* ── flying-to-cart animation ── */
  const flyToCart = (e) => {
    e.stopPropagation()
    const img = imgRef.current
    const cartIcon = document.querySelector('.cart-btn')
    if (!img || !cartIcon) { dispatch({ type:'ADD_CART', product }); showToast(`✓ ${product.name.substring(0,28)}… added!`); return }
    const r1 = img.getBoundingClientRect()
    const r2 = cartIcon.getBoundingClientRect()
    const clone = img.cloneNode(true)
    clone.style.cssText = `
      position:fixed;z-index:9999;border-radius:12px;pointer-events:none;
      width:${r1.width}px;height:${r1.height}px;
      top:${r1.top}px;left:${r1.left}px;
      transition:all 0.7s cubic-bezier(0.4,0,0.2,1);
      object-fit:cover;opacity:1;
    `
    document.body.appendChild(clone)
    requestAnimationFrame(() => {
      clone.style.top    = r2.top + r2.height/2 + 'px'
      clone.style.left   = r2.left + r2.width/2 + 'px'
      clone.style.width  = '20px'
      clone.style.height = '20px'
      clone.style.opacity = '0'
      clone.style.borderRadius = '50%'
    })
    setTimeout(() => { clone.remove(); dispatch({ type:'ADD_CART', product }); showToast(`✓ ${product.name.substring(0,28)}… added!`) }, 720)
  }

  /* ── mouse shine effect ── */
  const onMouseMove = (e) => {
    const card = cardRef.current; if (!card) return
    const { left, top, width, height } = card.getBoundingClientRect()
    const x = ((e.clientX - left) / width)  * 100
    const y = ((e.clientY - top)  / height) * 100
    card.style.setProperty('--shine-x', x + '%')
    card.style.setProperty('--shine-y', y + '%')
  }

  return (
    <article
      ref={cardRef}
      className="pcard"
      onClick={() => onClick(product)}
      onMouseMove={onMouseMove}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(product)}
    >
      {/* shine overlay */}
      <div className="pcard-shine" aria-hidden/>

      <div className="pcard-img-wrap">
        <img ref={imgRef} src={product.image} alt={product.name} loading="lazy"
          onError={e => { e.target.src = 'https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=500' }}
        />
        {product.badge && <span className="pcard-badge">{product.badge}</span>}
        {disc >= 20    && <span className="pcard-disc">{disc}% OFF</span>}
        <button className={`pcard-wish ${wished?'wished':''}`} onClick={e => { e.stopPropagation(); dispatch({type:'TOGGLE_WISH',id:product._id}); showToast(wished?'Removed from wishlist':'❤️ Saved to wishlist') }} aria-label="Wishlist">
          <Icon name={wished?'heart-fill':'heart'} size={16}/>
        </button>
        <div className="pcard-overlay">
          <button className="pcard-quickview" onClick={e => { e.stopPropagation(); onClick(product) }}>
            <Icon name="eye" size={14}/> Quick View
          </button>
        </div>
      </div>

      <div className="pcard-body">
        <div className="pcard-brand">{product.brand}</div>
        <div className="pcard-name">{product.name}</div>
        <div className="pcard-stars">
          {'★'.repeat(Math.floor(product.rating))}
          <span className="pcard-rval">{product.rating}</span>
          <span className="pcard-rcount">({product.numReviews})</span>
        </div>
        <div className="pcard-footer">
          <div className="pcard-prices">
            <span className="pcard-price">₹{product.price}</span>
            <span className="pcard-mrp">₹{product.mrp}</span>
          </div>
          <button className={`pcard-cart-btn ${inCart?'in-cart':''}`} onClick={flyToCart}>
            {inCart ? `✓ In Cart (${inCart.qty})` : '+ Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}
