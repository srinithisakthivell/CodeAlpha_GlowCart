import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import axios from 'axios'
import Icon from '../components/Icon'
import './Auth.css'

// ── animated blob bg ────────────────────────────────────────────────────────
function BlobBg() {
  return (
    <div className="blob-bg" aria-hidden>
      <div className="blob b1"/><div className="blob b2"/>
      <div className="blob b3"/><div className="blob b4"/>
      <div className="blob b5"/>
    </div>
  )
}

// ── sparkle cursor trail ────────────────────────────────────────────────────
function SparkleTrail() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const onMove = (e) => {
      const sp = document.createElement('div')
      sp.className = 'sparkle-dot'
      sp.style.left = e.clientX + 'px'
      sp.style.top  = e.clientY + 'px'
      sp.style.setProperty('--r', Math.random() * 360 + 'deg')
      el.appendChild(sp)
      setTimeout(() => sp.remove(), 900)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return <div ref={ref} className="sparkle-layer" aria-hidden/>
}

// ── luxury 3D rotating serum showcase ──────────────────────────────────────
function SerumShowcase() {
  const bottleRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current; if (!container) return
    const onMove = (e) => {
      const { left, top, width, height } = container.getBoundingClientRect()
      const x = ((e.clientX - left) / width - 0.5) * 30
      const y = ((e.clientY - top)  / height - 0.5) * 20
      if (bottleRef.current) {
        bottleRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg) translateZ(0)`
      }
    }
    const onLeave = () => {
      if (bottleRef.current) bottleRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)'
    }
    container.addEventListener('mousemove', onMove)
    container.addEventListener('mouseleave', onLeave)
    return () => { container.removeEventListener('mousemove', onMove); container.removeEventListener('mouseleave', onLeave) }
  }, [])

  return (
    <div className="serum-showcase" ref={containerRef}>
      {/* Ambient glow rings */}
      <div className="showcase-ring r1"/>
      <div className="showcase-ring r2"/>
      <div className="showcase-ring r3"/>

      {/* The big serum bottle */}
      <div className="showcase-bottle-wrap" ref={bottleRef}>
        <img
          className="showcase-bottle"
          src="https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=480"
          alt="GlowLab Vitamin C Serum"
        />
        {/* Light reflection overlay */}
        <div className="showcase-light"/>
      </div>

      {/* Floating badges */}
      <div className="showcase-badge sb-top">
        <span>✦</span> Vitamin C 10%
      </div>
      <div className="showcase-badge sb-bottom">
        🌟 #1 Best Seller
      </div>
      <div className="showcase-badge sb-left">
        🧪 Dermat Tested
      </div>

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <div key={i} className="showcase-particle" style={{
          '--delay': `${i * 0.4}s`,
          '--dur': `${4 + i * 0.7}s`,
          '--size': `${6 + (i % 4) * 3}px`,
          top: `${15 + (i * 10) % 70}%`,
          left: `${10 + (i * 13) % 80}%`,
        }}/>
      ))}
    </div>
  )
}

// ── floating product images (for register) ──────────────────────────────────
const FLOATERS = [
  { src: 'https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=200', style: { top:'8%', left:'5%', animationDelay:'0s', animationDuration:'6s', width:90 } },
  { src: 'https://images.pexels.com/photos/3735657/pexels-photo-3735657.jpeg?auto=compress&cs=tinysrgb&w=200', style: { top:'55%', left:'3%', animationDelay:'1.5s', animationDuration:'7s', width:75 } },
  { src: 'https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg?auto=compress&cs=tinysrgb&w=200', style: { top:'20%', right:'4%', animationDelay:'0.8s', animationDuration:'5.5s', width:85 } },
  { src: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=200', style: { bottom:'12%', right:'6%', animationDelay:'2s', animationDuration:'8s', width:70 } },
  { src: 'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=200', style: { bottom:'5%', left:'8%', animationDelay:'1s', animationDuration:'6.5s', width:80 } },
]

export function Login() {
  const nav = useNavigate()
  const { dispatch, showToast } = useCart()
  const [form, setForm]     = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError]   = useState('')
  const [showPass, setShowPass] = useState(false)
  const upd = k => e => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const { data } = await axios.post('/api/auth/login', form)
      dispatch({ type: 'SET_USER', user: data.user, token: data.token })
      showToast(`Welcome back, ${data.user.name}! 💄`)
      nav('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password')
    } finally { setLoading(false) }
  }

  const useDemo = () => {
    setForm({ email: 'demo@glowcart.com', password: 'demo123' })
    showToast('Demo credentials filled — click Sign In!')
  }

  return (
    <div className="auth-page">
      <SparkleTrail/>
      <BlobBg/>

      {/* ── LEFT — luxury serum showcase ── */}
      <div className="auth-left auth-left-luxury">
        <div className="auth-left-content">
          <div className="auth-brand" onClick={() => nav('/')}>GlowCart 💄</div>
          <h2 className="auth-left-title">Your Glow<br/><em>Starts Here</em></h2>
          <p className="auth-left-sub">50,000+ glowing customers. Science-backed beauty. Delivered to your door.</p>
          <div className="auth-left-perks">
            {['✦ Personalised Skin Routine','✦ 100% Authentic Products','✦ Free shipping on ₹999+'].map(p => (
              <div key={p} className="auth-left-perk">{p}</div>
            ))}
          </div>
        </div>

        {/* Big rotating serum — the "hero moment" */}
        <SerumShowcase />

        <div className="auth-left-rings">
          <div className="auth-ring r1"/><div className="auth-ring r2"/><div className="auth-ring r3"/>
        </div>
      </div>

      {/* ── RIGHT — form ── */}
      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-emoji">✨</div>
          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-sub">Sign in to your GlowCart account</p>

          {error && <div className="auth-error"><Icon name="x" size={14}/> {error}</div>}

          <form onSubmit={submit} className="auth-form">
            <div className="auth-field">
              <label>Email Address</label>
              <div className="auth-input-wrap">
                <Icon name="user" size={16}/>
                <input type="email" placeholder="you@email.com" value={form.email} onChange={upd('email')} required/>
              </div>
            </div>
            <div className="auth-field">
              <label>Password</label>
              <div className="auth-input-wrap">
                <Icon name="lock" size={16}/>
                <input type={showPass?'text':'password'} placeholder="••••••••" value={form.password} onChange={upd('password')} required/>
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  <Icon name="eye" size={15}/>
                </button>
              </div>
            </div>
            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <><span className="auth-spinner"/> Signing in…</> : 'Sign In →'}
            </button>
          </form>

          <div className="auth-or"><span>or</span></div>
          <button className="demo-btn" onClick={useDemo}>🧪 Use Demo Account</button>

          <p className="auth-switch">New to GlowCart? <Link to="/register">Create an account</Link></p>
        </div>
      </div>
    </div>
  )
}

// ────────────────────────────────────────────────────────────────────────────
export function Register() {
  const nav = useNavigate()
  const { dispatch, showToast } = useCart()
  const [form, setForm]   = useState({ name:'', email:'', password:'', skinType:'', concern:'' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPass, setShowPass] = useState(false)
  const SKIN_TYPES = ['Oily','Dry','Combination','Sensitive']
  const CONCERNS   = ['Acne','Dark Spots','Dryness','Aging','Pigmentation','Pores']
  const upd = k => e => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const { data } = await axios.post('/api/auth/register', form)
      dispatch({ type: 'SET_USER', user: data.user, token: data.token })
      showToast(`Welcome to GlowCart, ${data.user.name}! 🌸`)
      nav('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally { setLoading(false) }
  }

  return (
    <div className="auth-page">
      <SparkleTrail/>
      <BlobBg/>

      <div className="auth-left">
        {FLOATERS.map((f,i) => (
          <div key={i} className="auth-floater" style={f.style}>
            <img src={f.src} alt="" style={{width: f.style.width}}/>
          </div>
        ))}
        <div className="auth-left-content">
          <div className="auth-brand" onClick={() => nav('/')}>GlowCart 💄</div>
          <h2 className="auth-left-title">Join the<br/><em>Glow Squad</em></h2>
          <p className="auth-left-sub">Get a personalised beauty routine curated just for your skin type.</p>
          <div className="auth-left-perks">
            {['✦ Free Skin Type Analysis','✦ AI Beauty Assistant','✦ Exclusive Member Deals'].map(p => (
              <div key={p} className="auth-left-perk">{p}</div>
            ))}
          </div>
        </div>
        <div className="auth-left-rings">
          <div className="auth-ring r1"/><div className="auth-ring r2"/><div className="auth-ring r3"/>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-card">
          <div className="auth-card-emoji">🌸</div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-sub">Start your personalised glow journey</p>

          {error && <div className="auth-error"><Icon name="x" size={14}/> {error}</div>}

          <form onSubmit={submit} className="auth-form">
            <div className="auth-field">
              <label>Full Name</label>
              <div className="auth-input-wrap">
                <Icon name="user" size={16}/>
                <input placeholder="Your name" value={form.name} onChange={upd('name')} required/>
              </div>
            </div>
            <div className="auth-field">
              <label>Email Address</label>
              <div className="auth-input-wrap">
                <Icon name="search" size={16}/>
                <input type="email" placeholder="you@email.com" value={form.email} onChange={upd('email')} required/>
              </div>
            </div>
            <div className="auth-field">
              <label>Password</label>
              <div className="auth-input-wrap">
                <Icon name="lock" size={16}/>
                <input type={showPass?'text':'password'} placeholder="Min 6 characters" value={form.password} onChange={upd('password')} required/>
                <button type="button" className="pass-toggle" onClick={() => setShowPass(!showPass)}>
                  <Icon name="eye" size={15}/>
                </button>
              </div>
            </div>
            <div className="auth-field">
              <label>Skin Type <span className="optional">(helps us personalise)</span></label>
              <div className="chip-group">
                {SKIN_TYPES.map(s => (
                  <button key={s} type="button" className={`chip ${form.skinType===s?'active':''}`}
                    onClick={() => setForm({...form, skinType: form.skinType===s?'':s})}>{s}</button>
                ))}
              </div>
            </div>
            <div className="auth-field">
              <label>Main Concern <span className="optional">(optional)</span></label>
              <div className="chip-group">
                {CONCERNS.map(c => (
                  <button key={c} type="button" className={`chip ${form.concern===c?'active':''}`}
                    onClick={() => setForm({...form, concern: form.concern===c?'':c})}>{c}</button>
                ))}
              </div>
            </div>
            <button type="submit" className="auth-submit" disabled={loading}>
              {loading ? <><span className="auth-spinner"/> Creating account…</> : 'Create Account →'}
            </button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </div>
    </div>
  )
}
