import { useState, useRef, useEffect } from 'react'
import { LOCAL_PRODUCTS, SKIN_QUIZ, CONCERNS } from '../data'
import { useCart } from '../context/CartContext'
import Icon from './Icon'
import './GlowBot.css'

const STEPS = [
  { key: 'welcome', bot: "Hi! I'm GlowBot ✨ Your personal beauty assistant. What's your main skin concern?" , options: CONCERNS.slice(0,6) },
  { key: 'skinType', bot: "Got it! What's your skin type?", options: Object.keys(SKIN_QUIZ) },
  { key: 'age', bot: "Almost there! What's your age range?", options: ['Under 20','20–25','25–35','35–45','45+'] },
]

export default function GlowBot({ onProductClick }) {
  const { dispatch, showToast } = useCart()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [messages, setMessages] = useState([
    { from: 'bot', text: STEPS[0].bot, options: STEPS[0].options }
  ])
  const [results, setResults] = useState(null)
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const pick = (val) => {
    const key = STEPS[step].key
    const newAnswers = { ...answers, [key]: val }
    setAnswers(newAnswers)

    setMessages(prev => [...prev, { from: 'user', text: val }])
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      if (step < STEPS.length - 1) {
        const next = STEPS[step + 1]
        setMessages(prev => [...prev, { from: 'bot', text: next.bot, options: next.options }])
        setStep(step + 1)
      } else {
        // compute results
        const { concern, skinType } = newAnswers
        const ids = new Set([
          ...(SKIN_QUIZ[skinType]?.ids || []),
          ...LOCAL_PRODUCTS.filter(p => p.concerns?.includes(concern)).map(p => p._id),
        ])
        const recs = LOCAL_PRODUCTS.filter(p => ids.has(p._id)).slice(0, 4)
        setResults(recs)
        setMessages(prev => [...prev, {
          from: 'bot',
          text: `Based on your ${concern} concern and ${skinType} skin, here are my top picks for you! 🌸`,
        }])
      }
    }, 900)
  }

  const reset = () => {
    setStep(0); setAnswers({}); setResults(null)
    setMessages([{ from: 'bot', text: STEPS[0].bot, options: STEPS[0].options }])
  }

  return (
    <>
      {/* Floating button */}
      <button className={`glowbot-fab ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Open GlowBot">
        {open ? <Icon name="x" size={22}/> : <span className="glowbot-fab-emoji">✨</span>}
        {!open && <span className="glowbot-fab-label">GlowBot</span>}
      </button>

      {open && (
        <div className="glowbot-panel">
          <div className="glowbot-header">
            <div className="glowbot-avatar">✨</div>
            <div>
              <div className="glowbot-name">GlowBot</div>
              <div className="glowbot-status">AI Beauty Consultant · Online</div>
            </div>
            <button className="glowbot-close" onClick={() => setOpen(false)}><Icon name="x" size={16}/></button>
          </div>

          <div className="glowbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`glowbot-msg ${m.from}`}>
                {m.from === 'bot' && <div className="glowbot-msg-avatar">✨</div>}
                <div className="glowbot-bubble">
                  {m.text}
                  {m.options && !results && step === messages.filter(x=>x.from==='bot').length - 1 && (
                    <div className="glowbot-options">
                      {m.options.map(o => (
                        <button key={o} className="glowbot-opt" onClick={() => pick(o)}>{o}</button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="glowbot-msg bot">
                <div className="glowbot-msg-avatar">✨</div>
                <div className="glowbot-bubble glowbot-typing">
                  <span/><span/><span/>
                </div>
              </div>
            )}

            {results && (
              <div className="glowbot-results">
                {results.map(p => (
                  <div key={p._id} className="glowbot-product" onClick={() => { onProductClick(p); setOpen(false) }}>
                    <img src={p.image} alt={p.name}/>
                    <div className="glowbot-product-info">
                      <div className="glowbot-product-name">{p.name}</div>
                      <div className="glowbot-product-price">₹{p.price}</div>
                    </div>
                    <button className="glowbot-add" onClick={e => { e.stopPropagation(); dispatch({type:'ADD_CART',product:p}); showToast(`✓ ${p.name.substring(0,24)}… added!`) }}>
                      + Cart
                    </button>
                  </div>
                ))}
                <button className="glowbot-restart" onClick={reset}>↩ Start over</button>
              </div>
            )}

            <div ref={endRef}/>
          </div>
        </div>
      )}
    </>
  )
}
