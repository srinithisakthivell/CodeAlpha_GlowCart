import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import './Hero.css'

const PARTICLES = [
  { size:10, top:'22%', left:'62%', delay:'0s',   dur:'5s'   },
  { size:7,  top:'58%', left:'76%', delay:'1.2s', dur:'6s'   },
  { size:13, top:'38%', left:'86%', delay:'0.5s', dur:'4.5s' },
  { size:6,  top:'72%', left:'66%', delay:'2s',   dur:'7s'   },
  { size:9,  top:'16%', left:'74%', delay:'0.8s', dur:'5.5s' },
  { size:5,  top:'82%', left:'82%', delay:'1.8s', dur:'6.5s' },
  { size:8,  top:'47%', left:'92%', delay:'0.3s', dur:'4s'   },
  { size:11, top:'30%', left:'55%', delay:'2.4s', dur:'7.5s' },
  { size:4,  top:'65%', left:'58%', delay:'3s',   dur:'5.8s' },
]

export default function Hero() {
  const nav      = useNavigate()
  const serumRef = useRef(null)
  const heroRef  = useRef(null)

  useEffect(() => {
    const hero = heroRef.current; if (!hero) return
    const onMove = (e) => {
      const { left, top, width, height } = hero.getBoundingClientRect()
      const x = ((e.clientX - left) / width  - 0.5) * 16
      const y = ((e.clientY - top)  / height - 0.5) * 10
      if (serumRef.current) {
        const base = serumRef.current.style.animationPlayState === 'paused' ? '' : ''
        serumRef.current.style.transform =
          `translateY(var(--fy,0px)) rotate(var(--fr,-2deg)) translate(${x*0.5}px,${y*0.5}px)`
      }
    }
    hero.addEventListener('mousemove', onMove)
    return () => hero.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero-orb orb1"/><div className="hero-orb orb2"/><div className="hero-orb orb3"/>

      {/* LEFT */}
      <div className="hero-content">
        <div className="hero-pill fade-up" style={{animationDelay:'0.1s'}}>
          <span className="hero-pill-dot"/>✨ New Arrivals 2025 · Glow Season
        </div>
        <h1 className="hero-title fade-up" style={{animationDelay:'0.2s'}}>
          Your Skin<br/>Deserves<br/><em>Better</em>
        </h1>
        <p className="hero-sub fade-up" style={{animationDelay:'0.35s'}}>
          Science-backed skincare, luxe makeup & hair rituals — curated for every Indian skin tone.
        </p>
        <div className="hero-btns fade-up" style={{animationDelay:'0.5s'}}>
          <button className="btn-primary hero-cta" onClick={() => nav('/shop')}>Shop Now ✦</button>
          <button className="btn-outline" onClick={() => nav('/quiz')}>Take Skin Quiz</button>
        </div>
        <div className="hero-stats fade-up" style={{animationDelay:'0.65s'}}>
          {[['50K+','Happy Customers'],['20+','Products'],['4.8★','Avg Rating'],['100%','Authentic']].map(([n,l]) => (
            <div key={l} className="hero-stat">
              <span className="hero-stat-num">{n}</span>
              <span className="hero-stat-label">{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-visual">
        {PARTICLES.map((p,i) => (
          <div key={i} className="particle" style={{width:p.size,height:p.size,top:p.top,left:p.left,animationDelay:p.delay,animationDuration:p.dur}}/>
        ))}
        <div className="serum-ring ring1"/><div className="serum-ring ring2"/>
        <div className="serum-wrap" ref={serumRef}>
          <img
            className="serum-img"
            src="https://images.pexels.com/photos/3321416/pexels-photo-3321416.jpeg?auto=compress&cs=tinysrgb&w=480"
            alt="GlowLab Vitamin C Serum"
          />
          <div className="serum-badge badge-top"><span>✦</span> Vitamin C 10%</div>
          <div className="serum-badge badge-bottom">🌟 Best Seller</div>
        </div>
        <div className="deco-star s1">✦</div>
        <div className="deco-star s2">✦</div>
        <div className="deco-star s3">◆</div>
      </div>
    </section>
  )
}
