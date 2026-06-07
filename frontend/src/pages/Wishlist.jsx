import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { LOCAL_PRODUCTS } from '../data'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { useState } from 'react'
import Icon from '../components/Icon'
import './Wishlist.css'

export default function Wishlist() {
  const nav = useNavigate()
  const { wishlist, dispatch, showToast } = useCart()
  const [selected, setSelected] = useState(null)

  const items = LOCAL_PRODUCTS.filter(p => wishlist.includes(p._id))

  const moveAllToCart = () => {
    items.forEach(p => dispatch({ type: 'ADD_CART', product: p }))
    showToast(`🛍️ ${items.length} items added to cart!`)
  }

  return (
    <div className="wishlist-page page-enter">
      <div className="wishlist-header">
        <div className="section-wrap">
          <h1 className="wishlist-title">My <span>Wishlist</span> ❤️</h1>
          <p className="wishlist-sub">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="section-wrap wishlist-body">
        {items.length === 0 ? (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">❤️</div>
            <h2>Your wishlist is empty</h2>
            <p>Save products you love to buy them later. Tap the heart icon on any product.</p>
            <button className="btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => nav('/shop')}>
              <Icon name="sparkle" size={16}/> Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="wishlist-toolbar">
              <span>{items.length} item{items.length !== 1 ? 's' : ''}</span>
              <button className="btn-outline wishlist-cart-all" onClick={moveAllToCart}>
                <Icon name="cart" size={16}/> Move All to Cart
              </button>
            </div>
            <div className="wishlist-grid">
              {items.map(p => <ProductCard key={p._id} product={p} onClick={setSelected}/>)}
            </div>
          </>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
    </div>
  )
}
