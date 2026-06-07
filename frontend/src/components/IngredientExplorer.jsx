import { useState } from 'react'
import { INGREDIENTS_DB } from '../data'
import './IngredientExplorer.css'

export default function IngredientExplorer() {
  const [selected, setSelected] = useState(null)
  const ingredients = Object.entries(INGREDIENTS_DB)

  return (
    <section className="ingredient-section">
      <div className="section-wrap">
        <div className="section-header fade-up">
          <div>
            <div className="section-pill">🔬 Science Corner</div>
            <h2 className="section-title">Ingredient <span>Explorer</span></h2>
            <p className="section-sub">Tap any ingredient to discover what it actually does for your skin</p>
          </div>
        </div>
        <div className="ingredient-grid fade-up">
          {ingredients.map(([name, data]) => (
            <button
              key={name}
              className={`ingredient-chip ${selected?.[0] === name ? 'active' : ''}`}
              onClick={() => setSelected(selected?.[0] === name ? null : [name, data])}
            >
              <span className="ing-emoji">{data.emoji}</span>
              <span className="ing-name">{name}</span>
            </button>
          ))}
        </div>

        {selected && (
          <div className="ingredient-modal fade-in" key={selected[0]}>
            <div className="ing-modal-header">
              <span className="ing-modal-emoji">{selected[1].emoji}</span>
              <div>
                <h3 className="ing-modal-name">{selected[0]}</h3>
                <div className="ing-modal-for">
                  {selected[1].goodFor.map(g => <span key={g} className="ing-good-tag">{g}</span>)}
                </div>
              </div>
              <button className="ing-close" onClick={() => setSelected(null)}>✕</button>
            </div>
            <div className="ing-modal-body">
              <div className="ing-row">
                <div className="ing-row-icon">✦</div>
                <div><strong>What it does</strong><p>{selected[1].benefit}</p></div>
              </div>
              <div className="ing-row">
                <div className="ing-row-icon">📋</div>
                <div><strong>How to use</strong><p>{selected[1].usage}</p></div>
              </div>
              <div className="ing-row">
                <div className="ing-row-icon">⚠️</div>
                <div><strong>Watch out for</strong><p>{selected[1].sideEffects}</p></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
