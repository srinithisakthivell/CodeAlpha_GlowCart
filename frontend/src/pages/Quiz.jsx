import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SKIN_QUIZ, CONCERNS, LOCAL_PRODUCTS } from '../data'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import Icon from '../components/Icon'
import './Quiz.css'

export default function Quiz() {
  const nav = useNavigate()
  const [step, setStep]         = useState(0) // 0=quiz, 1=ai
  const [skinType, setSkinType] = useState(null)
  const [selected, setSelected] = useState(null)
  const [aiForm, setAiForm]     = useState({ age: '', skinType: '', concern: '' })
  const [aiResult, setAiResult] = useState(null)
  const [loading, setLoading]   = useState(false)

  const quizRecs = skinType
    ? LOCAL_PRODUCTS.filter(p => SKIN_QUIZ[skinType].ids.includes(p._id))
    : []

  const runAI = () => {
    if (!aiForm.skinType || !aiForm.concern) return
    setLoading(true)
    setTimeout(() => {
      const ids = new Set([
        ...(SKIN_QUIZ[aiForm.skinType]?.ids || []),
        ...LOCAL_PRODUCTS.filter(p => p.concerns?.includes(aiForm.concern)).map(p => p._id),
      ])
      setAiResult(LOCAL_PRODUCTS.filter(p => ids.has(p._id)).slice(0, 4))
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="quiz-page page-enter">
      {/* HEADER */}
      <div className="quiz-page-header">
        <div className="section-wrap">
          <div className="quiz-page-pill">✨ Personalisation</div>
          <h1 className="quiz-page-title">Find Your Perfect <span>Routine</span></h1>
          <p className="quiz-page-sub">Two powerful tools to discover exactly what your skin needs.</p>
          <div className="quiz-page-tabs">
            <button className={`quiz-tab ${step===0?'active':''}`} onClick={() => setStep(0)}>
              🧪 Skin Type Quiz
            </button>
            <button className={`quiz-tab ${step===1?'active':''}`} onClick={() => setStep(1)}>
              🤖 AI Routine Builder
            </button>
          </div>
        </div>
      </div>

      <div className="section-wrap quiz-page-body">

        {/* ── SKIN TYPE QUIZ ── */}
        {step === 0 && (
          <div className="quiz-panel fade-in">
            <h2 className="quiz-q">What best describes your skin?</h2>
            <p className="quiz-hint">Tap your skin type below to instantly see curated product recommendations.</p>
            <div className="quiz-skin-grid">
              {Object.entries(SKIN_QUIZ).map(([k, v]) => (
                <button key={k}
                  className={`quiz-skin-card ${skinType===k?'active':''}`}
                  onClick={() => setSkinType(skinType===k ? null : k)}>
                  <span className="quiz-skin-emoji">{v.emoji}</span>
                  <span className="quiz-skin-label">{k}</span>
                  <span className="quiz-skin-tip">{v.tip.substring(0, 60)}…</span>
                  {skinType === k && <span className="quiz-skin-check"><Icon name="check" size={14}/></span>}
                </button>
              ))}
            </div>

            {skinType && (
              <div className="quiz-result fade-in">
                <div className="quiz-result-banner">
                  <div>
                    <div className="quiz-result-label">Your Skin Type</div>
                    <div className="quiz-result-type">{SKIN_QUIZ[skinType].emoji} {skinType} Skin</div>
                    <p className="quiz-result-tip">{SKIN_QUIZ[skinType].tip}</p>
                  </div>
                  <button className="btn-primary" onClick={() => nav(`/shop?skin=${skinType}`)}>
                    Shop All {skinType} Products →
                  </button>
                </div>
                <h3 className="quiz-recs-title">Recommended for you</h3>
                <div className="quiz-recs-grid">
                  {quizRecs.map(p => <ProductCard key={p._id} product={p} onClick={setSelected}/>)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── AI ROUTINE BUILDER ── */}
        {step === 1 && (
          <div className="ai-panel fade-in">
            <div className="ai-panel-header">
              <div className="ai-badge-big"><Icon name="sparkle" size={16}/> AI-Powered Beauty Assistant</div>
              <h2 className="ai-panel-title">Build Your Personalised <em>Routine</em></h2>
              <p className="ai-panel-sub">Tell us about yourself and we'll curate the perfect skincare routine for your unique needs.</p>
            </div>

            <div className="ai-cards">
              <div className="ai-card">
                <div className="ai-card-num">01</div>
                <label className="ai-card-label">Your Age Range</label>
                <select value={aiForm.age} onChange={e => setAiForm({...aiForm, age: e.target.value})}>
                  <option value="">Select…</option>
                  {['Under 20','20-25','25-35','35-45','45+'].map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div className="ai-card">
                <div className="ai-card-num">02</div>
                <label className="ai-card-label">Skin Type</label>
                <div className="ai-skin-opts">
                  {Object.entries(SKIN_QUIZ).map(([k,v]) => (
                    <button key={k}
                      className={`ai-skin-opt ${aiForm.skinType===k?'active':''}`}
                      onClick={() => setAiForm({...aiForm, skinType: k})}>
                      {v.emoji} {k}
                    </button>
                  ))}
                </div>
              </div>
              <div className="ai-card">
                <div className="ai-card-num">03</div>
                <label className="ai-card-label">Main Concern</label>
                <div className="ai-concern-opts">
                  {CONCERNS.map(c => (
                    <button key={c}
                      className={`ai-concern-opt ${aiForm.concern===c?'active':''}`}
                      onClick={() => setAiForm({...aiForm, concern: c})}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              className={`ai-go-btn btn-primary ${loading?'loading':''}`}
              onClick={runAI}
              disabled={!aiForm.skinType || !aiForm.concern || loading}>
              {loading ? <><span className="ai-spinner"/></> : '✨ Generate My Routine'}
            </button>

            {aiResult && (
              <div className="ai-output fade-in">
                <div className="ai-output-header">
                  <div className="ai-output-title">
                    <Icon name="sparkle" size={18}/>
                    Your Personalised Routine is Ready!
                  </div>
                  <p className="ai-output-sub">
                    Based on your <strong>{aiForm.skinType}</strong> skin and concern for <strong>{aiForm.concern}</strong>
                  </p>
                </div>
                <div className="quiz-recs-grid">
                  {aiResult.map(p => <ProductCard key={p._id} product={p} onClick={setSelected}/>)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
    </div>
  )
}
