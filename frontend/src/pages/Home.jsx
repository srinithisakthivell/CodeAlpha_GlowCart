import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import GlowBot from '../components/GlowBot'
import IngredientExplorer from '../components/IngredientExplorer'
import SkinAnalyzer from '../components/SkinAnalyzer'
import { LOCAL_PRODUCTS, SKIN_QUIZ, CONCERNS } from '../data'
import Icon from '../components/Icon'
import './Home.css'

export default function Home() {
  const nav = useNavigate()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [skinType, setSkinType]   = useState(null)

  const bestSellers  = LOCAL_PRODUCTS.filter(p => p.numReviews > 300).slice(0, 4)
  const skincare     = LOCAL_PRODUCTS.filter(p => p.category === 'Skincare').slice(0, 4)
  const makeup       = LOCAL_PRODUCTS.filter(p => p.category === 'Makeup')
  const haircare     = LOCAL_PRODUCTS.filter(p => p.category === 'Hair Care')

  const quizRecs = skinType
    ? LOCAL_PRODUCTS.filter(p => SKIN_QUIZ[skinType].ids.includes(p._id))
    : []

  return (
    <div className="home page-enter">
      <Hero />

      {/* STATS MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {['✦ 100% Authentic Products', '✦ Free Shipping on ₹999+', '✦ 50,000+ Happy Customers', '✦ Dermatologist Approved', '✦ Cruelty Free', '✦ Vegan Formulas',
            '✦ 100% Authentic Products', '✦ Free Shipping on ₹999+', '✦ 50,000+ Happy Customers', '✦ Dermatologist Approved', '✦ Cruelty Free', '✦ Vegan Formulas'].map((t,i) => (
            <span key={i} className="marquee-item">{t}</span>
          ))}
        </div>
      </div>

      {/* CATEGORIES GRID */}
      <section className="section-wrap home-cats">
        <div className="section-header fade-up">
          <div>
            <h2 className="section-title">Shop by <span>Category</span></h2>
            <p className="section-sub">Everything your skin and hair need</p>
          </div>
        </div>
        <div className="cat-grid fade-up">
          {[
            { label: 'Skincare', emoji: '🧴', color: '#FFF0F3', query: 'Skincare',  img: LOCAL_PRODUCTS[0].image },
            { label: 'Makeup',   emoji: '💄', color: '#FFF5F0', query: 'Makeup',    img: LOCAL_PRODUCTS[6].image },
            { label: 'Hair Care',emoji: '💇', color: '#F0FFF5', query: 'Hair Care', img: LOCAL_PRODUCTS[10].image },
          ].map(c => (
            <div key={c.label} className="cat-card" style={{'--cat-bg': c.color}}
              onClick={() => nav(`/shop?cat=${encodeURIComponent(c.query)}`)}>
              <img src={c.img} alt={c.label} />
              <div className="cat-overlay">
                <span className="cat-emoji">{c.emoji}</span>
                <span className="cat-label">{c.label}</span>
                <span className="cat-cta">Shop Now →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BEST SELLERS */}
      <ProductSection title="Best" accent="Sellers" sub="What everyone's obsessing over" products={bestSellers} onProduct={setSelectedProduct} onViewAll={() => nav('/shop')} />

      {/* SKIN QUIZ */}
      <section className="quiz-section">
        <div className="section-wrap">
          <div className="quiz-inner">
            <div className="quiz-left fade-up">
              <div className="section-pill">✨ Personalisation</div>
              <h2 className="section-title">What's your <span>skin type?</span></h2>
              <p className="section-sub">Select your skin type and we'll show you the perfect products for your unique needs.</p>
              <div className="skin-btns">
                {Object.entries(SKIN_QUIZ).map(([k, v]) => (
                  <button key={k} className={`skin-btn ${skinType===k?'active':''}`}
                    onClick={() => setSkinType(skinType===k ? null : k)}>
                    <span>{v.emoji}</span> {k}
                  </button>
                ))}
              </div>
              {skinType && <p className="quiz-tip">{SKIN_QUIZ[skinType].tip}</p>}
            </div>

            {skinType && quizRecs.length > 0 && (
              <div className="quiz-right fade-in">
                <div className="quiz-rec-title">Recommended for <strong>{skinType}</strong> skin</div>
                <div className="quiz-rec-grid">
                  {quizRecs.map(p => (
                    <div key={p._id} className="quiz-rec-card" onClick={() => setSelectedProduct(p)}>
                      <img src={p.image} alt={p.name} />
                      <div>
                        <div className="quiz-rec-name">{p.name}</div>
                        <div className="quiz-rec-price">₹{p.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="btn-primary" style={{marginTop:'1.2rem'}}
                  onClick={() => nav(`/shop?skin=${skinType}`)}>
                  Shop All {skinType} Picks →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SKINCARE SECTION */}
      <ProductSection title="🧴 Skincare" accent="Picks" sub="Science-backed formulas for your best skin" products={skincare} onProduct={setSelectedProduct} onViewAll={() => nav('/shop?cat=Skincare')} />

      {/* SKIN ANALYZER — signature feature */}
      <SkinAnalyzer onProductClick={setSelectedProduct} />

      {/* GLOWBOT PROMO BANNER */}
      <section className="section-wrap">
        <div className="glowbot-banner fade-up">
          <div className="glowbot-banner-content">
            <div className="glowbot-banner-emoji">✨</div>
            <div>
              <h3 className="glowbot-banner-title">Meet GlowBot — Your AI Beauty Consultant</h3>
              <p className="glowbot-banner-sub">Answer 3 quick questions and GlowBot curates a personalised routine just for you. Tap the button in the corner to chat!</p>
            </div>
          </div>
          <div className="glowbot-banner-features">
            {['💬 Conversational AI','🎯 Skin-type matching','🛒 Instant product picks'].map(f => (
              <div key={f} className="glowbot-banner-feat">{f}</div>
            ))}
          </div>
        </div>
      </section>

      {/* MAKEUP */}
      <ProductSection title="💄 Makeup" accent="Essentials" sub="Look your absolute best every day" products={makeup} onProduct={setSelectedProduct} onViewAll={() => nav('/shop?cat=Makeup')} />

      {/* INGREDIENT EXPLORER */}
      <IngredientExplorer />

      {/* ROUTINE BUILDER */}
      <section className="section-wrap">
        <div className="routine-banner fade-up">
          <div className="routine-banner-left">
            <div className="section-pill">📋 Coming Soon</div>
            <h2 className="section-title">Routine <span>Builder</span></h2>
            <p className="section-sub">Drag products into your morning and evening routine. Save and share your perfect regimen.</p>
            <div className="routine-steps">
              {[
                { step: '1', label: 'Cleanser', emoji: '🧼', time: 'AM + PM' },
                { step: '2', label: 'Serum',    emoji: '💧', time: 'AM + PM' },
                { step: '3', label: 'Moisturizer', emoji: '🧴', time: 'AM + PM' },
                { step: '4', label: 'SPF',      emoji: '☀️', time: 'AM only' },
              ].map(s => (
                <div key={s.step} className="routine-step">
                  <div className="routine-step-num">{s.step}</div>
                  <div className="routine-step-emoji">{s.emoji}</div>
                  <div>
                    <div className="routine-step-label">{s.label}</div>
                    <div className="routine-step-time">{s.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="routine-banner-right">
            <div className="routine-coming">
              <div className="routine-coming-icon">🚧</div>
              <div className="routine-coming-title">Routine Builder</div>
              <div className="routine-coming-sub">Drag-and-drop routine creator is coming soon. Take the Skin Quiz for personalised picks now.</div>
              <button className="btn-primary" onClick={() => nav('/quiz')}>Take Skin Quiz →</button>
            </div>
          </div>
        </div>
      </section>

      {/* HAIR CARE */}
      <ProductSection title="💇 Hair" accent="Care" sub="Your hair deserves the best too" products={haircare} onProduct={setSelectedProduct} onViewAll={() => nav('/shop?cat=Hair Care')} />

      {/* BANNER */}
      <section className="section-wrap">
        <div className="promo-banner fade-up">
          <div>
            <div className="promo-tag">Limited Time</div>
            <h3 className="promo-title">Get 20% off your first order</h3>
            <p className="promo-sub">Use code <strong>GLOW20</strong> at checkout · Min order ₹999</p>
          </div>
          <button className="btn-primary" onClick={() => nav('/shop')}>Claim Offer →</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-wrap">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">GlowCart 💄</div>
              <p className="footer-about">Your trusted destination for science-backed beauty. Every product is dermatologist-approved and 100% authentic.</p>
            </div>
            {[
              { heading: 'Shop', links: ['Skincare','Makeup','Hair Care','Best Sellers','New Arrivals'] },
              { heading: 'Help', links: ['Track Order','Returns','Shipping','FAQ','Contact'] },
              { heading: 'Discover', links: ['Skin Quiz','AI Routine','Beauty Blog','Sustainability'] },
            ].map(col => (
              <div key={col.heading}>
                <div className="footer-col-title">{col.heading}</div>
                {col.links.map(l => <button key={l} className="footer-link"
                  onClick={() => { if(l==='Skincare'||l==='Makeup'||l==='Hair Care') nav(`/shop?cat=${l}`) }}>{l}</button>)}
              </div>
            ))}
          </div>
          <div className="footer-bottom">© 2025 GlowCart. Crafted with 💄 for every skin type.</div>
        </div>
      </footer>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
      <GlowBot onProductClick={setSelectedProduct} />
    </div>
  )
}

function ProductSection({ title, accent, sub, products, onProduct, onViewAll }) {
  return (
    <section className="section-wrap product-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">{title} <span>{accent}</span></h2>
          <p className="section-sub">{sub}</p>
        </div>
        <button className="see-all-btn" onClick={onViewAll}>View all <Icon name="arrow-right" size={14}/></button>
      </div>
      <div className="products-grid">
        {products.map(p => <ProductCard key={p._id} product={p} onClick={onProduct} />)}
      </div>
    </section>
  )
}
