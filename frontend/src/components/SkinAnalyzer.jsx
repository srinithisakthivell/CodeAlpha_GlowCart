import { useState, useRef } from 'react'
import { LOCAL_PRODUCTS } from '../data'
import './SkinAnalyzer.css'

const SKIN_ANALYSIS_RESULTS = {
  'oily-acne': { type: 'Oily', concerns: ['Acne','Pores','Shine'], tip: 'Your T-zone overproduces oil. Focus on BHAs, niacinamide and oil-free moisturizers.', ids: ['p1','p5','p4'] },
  'dry-dull':  { type: 'Dry', concerns: ['Dryness','Dullness','Fine Lines'], tip: 'Your skin barrier needs love. Prioritise ceramides, hyaluronic acid and rich moisturizers.', ids: ['p2','p8','p6'] },
  'combo':     { type: 'Combination', concerns: ['Oily T-Zone','Dry Patches','Pores'], tip: 'Balance is key — lightweight hydration everywhere, targeted treatment on oily zones.', ids: ['p1','p2','p5'] },
  'sensitive':  { type: 'Sensitive', concerns: ['Redness','Sensitivity','Irritation'], tip: 'Stick to fragrance-free, minimal ingredient lists. Patch-test everything before full use.', ids: ['p3','p7','p4'] },
}

export default function SkinAnalyzer({ onProductClick }) {
  const [stage, setStage] = useState('upload') // upload | analyzing | result
  const [preview, setPreview] = useState(null)
  const [result, setResult] = useState(null)
  const [progress, setProgress] = useState(0)
  const inputRef = useRef(null)

  const handleFile = (file) => {
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    setStage('analyzing')
    setProgress(0)
    // Simulate AI analysis
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100 }
        return p + Math.random() * 18
      })
    }, 200)
    setTimeout(() => {
      clearInterval(interval)
      setProgress(100)
      const keys = Object.keys(SKIN_ANALYSIS_RESULTS)
      const r = SKIN_ANALYSIS_RESULTS[keys[Math.floor(Math.random() * keys.length)]]
      setTimeout(() => {
        setResult(r)
        setStage('result')
      }, 400)
    }, 2800)
  }

  const onDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer?.files?.[0] || e.target?.files?.[0]
    if (file && file.type.startsWith('image/')) handleFile(file)
  }

  const products = result ? LOCAL_PRODUCTS.filter(p => result.ids.includes(p._id)) : []

  return (
    <section className="analyzer-section">
      <div className="section-wrap">
        <div className="analyzer-inner fade-up">
          <div className="analyzer-left">
            <div className="section-pill">🤳 AI Feature</div>
            <h2 className="section-title">Skin <span>Analyzer</span></h2>
            <p className="section-sub" style={{marginBottom:'1.5rem'}}>
              Upload a selfie and our AI instantly reads your skin type, detects concerns, and recommends a personalised routine.
            </p>
            <div className="analyzer-features">
              {[['🔍','Skin Type Detection'],['⚠️','Concern Mapping'],['💊','Routine Builder'],['📊','Ingredient Match']].map(([e,l]) => (
                <div key={l} className="analyzer-feature"><span>{e}</span><span>{l}</span></div>
              ))}
            </div>
            <p className="analyzer-disclaimer">✦ Demo mode — no real image processing. Simulates AI analysis flow.</p>
          </div>

          <div className="analyzer-right">
            {stage === 'upload' && (
              <div
                className="analyzer-drop"
                onClick={() => inputRef.current?.click()}
                onDrop={onDrop}
                onDragOver={e => e.preventDefault()}
              >
                <input ref={inputRef} type="file" accept="image/*" style={{display:'none'}} onChange={onDrop}/>
                <div className="analyzer-drop-icon">🤳</div>
                <div className="analyzer-drop-title">Upload your selfie</div>
                <div className="analyzer-drop-sub">Drag & drop or tap to browse<br/><span>JPG, PNG — your photo stays private</span></div>
              </div>
            )}

            {stage === 'analyzing' && (
              <div className="analyzer-analyzing">
                <div className="analyzer-selfie-wrap">
                  <img src={preview} alt="Your selfie" className="analyzer-selfie"/>
                  <div className="analyzer-scan-line"/>
                </div>
                <div className="analyzer-status">Analysing skin…</div>
                <div className="analyzer-progress-bar">
                  <div className="analyzer-progress-fill" style={{width: Math.min(progress,100)+'%'}}/>
                </div>
                <div className="analyzer-steps">
                  {['Detecting skin type','Mapping concerns','Building routine'].map((s, i) => (
                    <div key={s} className={`analyzer-step ${progress > (i+1)*33 ? 'done' : ''}`}>
                      <span>{progress > (i+1)*33 ? '✓' : '○'}</span> {s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {stage === 'result' && result && (
              <div className="analyzer-result fade-in">
                <div className="analyzer-result-header">
                  <img src={preview} alt="Your selfie" className="analyzer-result-selfie"/>
                  <div>
                    <div className="analyzer-type-badge">{result.type} Skin</div>
                    <div className="analyzer-concerns">
                      {result.concerns.map(c => <span key={c}>{c}</span>)}
                    </div>
                  </div>
                </div>
                <p className="analyzer-tip">{result.tip}</p>
                <div className="analyzer-rec-title">Your personalised picks:</div>
                <div className="analyzer-rec-list">
                  {products.map(p => (
                    <div key={p._id} className="analyzer-rec-item" onClick={() => onProductClick(p)}>
                      <img src={p.image} alt={p.name}/>
                      <div>
                        <div className="analyzer-rec-name">{p.name}</div>
                        <div className="analyzer-rec-price">₹{p.price}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="analyzer-reset" onClick={() => { setStage('upload'); setPreview(null); setResult(null); }}>
                  ↩ Try another photo
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
