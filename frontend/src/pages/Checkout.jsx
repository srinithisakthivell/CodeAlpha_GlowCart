import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Icon from '../components/Icon'
import './Checkout.css'

export default function Checkout() {
  const nav = useNavigate()
  const { cart, cartTotal, dispatch, showToast } = useCart()
  const [step, setStep]   = useState(1)
  const [form, setForm]   = useState({ name:'', email:'', phone:'', address:'', city:'', state:'', pin:'' })
  const [pay, setPay]     = useState('card')
  const [card, setCard]   = useState({ num:'', exp:'', cvv:'', name:'' })
  const [placing, setPlacing] = useState(false)

  const shipping = cartTotal > 999 ? 0 : 79
  const discount = 0
  const total    = cartTotal + shipping - discount

  const upd  = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const updC = (k) => (e) => setCard({ ...card, [k]: e.target.value })

  if (cart.length === 0) {
    return (
      <div className="checkout-empty page-enter">
        <div style={{fontSize:'3rem',marginBottom:'1rem'}}>🛒</div>
        <h2>Your cart is empty</h2>
        <button className="btn-primary" style={{marginTop:'1.5rem'}} onClick={() => nav('/shop')}>Browse Products</button>
      </div>
    )
  }

  const placeOrder = async () => {
    setPlacing(true)
    await new Promise(r => setTimeout(r, 1500))
    dispatch({ type: 'CLEAR_CART' })
    showToast('🎉 Order placed successfully!')
    nav('/order-success')
  }

  return (
    <div className="checkout-page page-enter">
      <div className="section-wrap checkout-header">
        <button className="back-btn" onClick={() => nav(-1)}><Icon name="arrow-left" size={18}/></button>
        <h1 className="checkout-title">Checkout</h1>
        <div className="checkout-steps">
          {['Address','Payment','Confirm'].map((s,i) => (
            <div key={s} className={`cstep ${step>i?'done':''} ${step===i+1?'active':''}`}>
              <div className="cstep-num">{step>i+1?<Icon name="check" size={12}/>:i+1}</div>
              <span>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="section-wrap checkout-body">
        <div className="checkout-main">

          {/* STEP 1 - ADDRESS */}
          {step === 1 && (
            <div className="checkout-card fade-in">
              <div className="checkout-card-title"><Icon name="map-pin" size={18}/> Delivery Address</div>
              <div className="checkout-grid">
                {[['name','Full Name','text'],['email','Email','email'],['phone','Phone Number','tel'],['address','Street Address','text'],['city','City','text'],['state','State','text'],['pin','PIN Code','text']].map(([k,l,t]) => (
                  <div key={k} className={`checkout-field ${k==='address'?'span-2':''}`}>
                    <label>{l}</label>
                    <input type={t} placeholder={l} value={form[k]} onChange={upd(k)} required />
                  </div>
                ))}
              </div>
              <button className="btn-primary checkout-next" onClick={() => setStep(2)}>
                Continue to Payment →
              </button>
            </div>
          )}

          {/* STEP 2 - PAYMENT */}
          {step === 2 && (
            <div className="checkout-card fade-in">
              <div className="checkout-card-title"><Icon name="lock" size={18}/> Payment Method</div>
              <div className="pay-methods">
                {[['card','💳 Credit / Debit Card'],['upi','📱 UPI'],['netbanking','🏦 Net Banking'],['cod','📦 Cash on Delivery']].map(([k,l]) => (
                  <label key={k} className={`pay-method ${pay===k?'active':''}`}>
                    <input type="radio" name="pay" value={k} checked={pay===k} onChange={() => setPay(k)} />
                    <span>{l}</span>
                  </label>
                ))}
              </div>
              {pay === 'card' && (
                <div className="card-form">
                  <div className="checkout-field span-2">
                    <label>Card Number</label>
                    <input placeholder="1234 5678 9012 3456" maxLength={19} value={card.num} onChange={updC('num')} />
                  </div>
                  <div className="checkout-grid" style={{gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                    <div className="checkout-field">
                      <label>Expiry Date</label>
                      <input placeholder="MM/YY" maxLength={5} value={card.exp} onChange={updC('exp')} />
                    </div>
                    <div className="checkout-field">
                      <label>CVV</label>
                      <input placeholder="•••" maxLength={3} type="password" value={card.cvv} onChange={updC('cvv')} />
                    </div>
                  </div>
                  <div className="checkout-field span-2">
                    <label>Name on Card</label>
                    <input placeholder="As on card" value={card.name} onChange={updC('name')} />
                  </div>
                </div>
              )}
              {pay === 'upi' && (
                <div className="checkout-field" style={{marginTop:'1rem'}}>
                  <label>UPI ID</label>
                  <input placeholder="yourname@upi" />
                </div>
              )}
              {pay === 'cod' && (
                <div className="cod-note"><Icon name="package" size={16}/> Cash on delivery. Pay when your order arrives.</div>
              )}
              <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem'}}>
                <button className="btn-outline" onClick={() => setStep(1)}><Icon name="arrow-left" size={16}/> Back</button>
                <button className="btn-primary checkout-next" onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {/* STEP 3 - CONFIRM */}
          {step === 3 && (
            <div className="checkout-card fade-in">
              <div className="checkout-card-title"><Icon name="package" size={18}/> Order Review</div>
              <div className="review-items">
                {cart.map(i => (
                  <div key={i._id} className="review-item">
                    <img src={i.image} alt={i.name} />
                    <div className="review-item-info">
                      <div className="review-item-name">{i.name}</div>
                      <div className="review-item-brand">{i.brand} · Qty: {i.qty}</div>
                    </div>
                    <div className="review-item-price">₹{i.price * i.qty}</div>
                  </div>
                ))}
              </div>
              <div className="review-address">
                <Icon name="map-pin" size={15}/>
                <span>{form.name}, {form.address}, {form.city} – {form.pin}</span>
              </div>
              <div style={{display:'flex',gap:'1rem',marginTop:'1.5rem'}}>
                <button className="btn-outline" onClick={() => setStep(2)}><Icon name="arrow-left" size={16}/> Back</button>
                <button className="btn-primary checkout-next" onClick={placeOrder} disabled={placing}>
                  {placing ? <><span className="ai-spinner"/> Placing order…</> : '🎉 Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* SUMMARY SIDEBAR */}
        <div className="checkout-summary">
          <div className="summary-title">Order Summary</div>
          {cart.map(i => (
            <div key={i._id} className="summary-item">
              <img src={i.image} alt={i.name} />
              <div className="summary-item-name">{i.name.substring(0,24)}…</div>
              <div className="summary-item-price">₹{i.price * i.qty}</div>
            </div>
          ))}
          <div className="summary-divider"/>
          <div className="summary-row"><span>Subtotal</span><span>₹{cartTotal}</span></div>
          <div className="summary-row"><span>Shipping</span><span style={{color:shipping===0?'#22a87a':'inherit'}}>{shipping===0?'FREE':'₹79'}</span></div>
          {discount > 0 && <div className="summary-row discount"><span>Discount</span><span>-₹{discount}</span></div>}
          <div className="summary-divider"/>
          <div className="summary-total"><span>Total</span><span>₹{total}</span></div>
          <div className="summary-perks">
            {['100% Secure Payment','Easy 7-Day Returns','Authentic Products'].map(p => (
              <div key={p} className="summary-perk"><Icon name="check" size={13}/> {p}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
