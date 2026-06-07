import { useNavigate } from 'react-router-dom'
import Icon from '../components/Icon'
import './OrderSuccess.css'

export default function OrderSuccess() {
  const nav = useNavigate()
  return (
    <div className="success-page page-enter">
      <div className="success-ring r1"/><div className="success-ring r2"/><div className="success-ring r3"/>
      <div className="success-icon"><Icon name="check" size={42}/></div>
      <h1 className="success-title">Order Placed! 🎉</h1>
      <p className="success-sub">
        Thank you for shopping with GlowCart! Your glow essentials are on their way.<br/>
        Expected delivery in <strong>3–5 business days</strong>.
      </p>
      <div className="success-perks">
        {[['package','Packed & dispatched within 24 hours'],['truck','Tracked delivery to your doorstep'],['refresh','Easy 7-day returns if needed']].map(([icon,text]) => (
          <div key={text} className="success-perk"><Icon name={icon} size={16}/> {text}</div>
        ))}
      </div>
      <div style={{display:'flex',gap:'1rem',flexWrap:'wrap',justifyContent:'center',marginTop:'2rem'}}>
        <button className="btn-primary" onClick={() => nav('/')}>Continue Shopping ✨</button>
        <button className="btn-outline" onClick={() => nav('/profile')}>View Orders</button>
      </div>
    </div>
  )
}
