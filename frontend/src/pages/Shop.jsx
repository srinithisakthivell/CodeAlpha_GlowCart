import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { LOCAL_PRODUCTS, CATEGORIES, SKIN_QUIZ } from '../data'
import Icon from '../components/Icon'
import './Shop.css'

const pct = (p, m) => Math.round(((m - p) / m) * 100)

export default function Shop() {
  const loc = useLocation()
  const params = new URLSearchParams(loc.search)

  const [selected, setSelected]   = useState(null)
  const [catFilter, setCat]        = useState(params.get('cat') || 'All')
  const [skinFilter, setSkin]      = useState(params.get('skin') || '')
  const [sort, setSort]            = useState('popular')
  const [searchQ, setSearchQ]      = useState(params.get('q') || '')
  const [priceMax, setPriceMax]    = useState(2000)
  const [showFilter, setShowFilter]= useState(false)

  useEffect(() => {
    const p = new URLSearchParams(loc.search)
    if (p.get('cat'))  setCat(p.get('cat'))
    if (p.get('skin')) setSkin(p.get('skin'))
    if (p.get('q'))    setSearchQ(p.get('q'))
  }, [loc.search])

  let products = [...LOCAL_PRODUCTS]

  if (catFilter !== 'All') products = products.filter(p => p.category === catFilter)
  if (skinFilter)          products = products.filter(p => p.skinTypes.includes(skinFilter) || p.skinTypes.includes('All'))
  if (searchQ)             products = products.filter(p =>
    p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchQ.toLowerCase()) ||
    p.subcategory.toLowerCase().includes(searchQ.toLowerCase())
  )
  products = products.filter(p => p.price <= priceMax)

  if (sort === 'popular')   products.sort((a, b) => b.numReviews - a.numReviews)
  if (sort === 'rating')    products.sort((a, b) => b.rating - a.rating)
  if (sort === 'price-low') products.sort((a, b) => a.price - b.price)
  if (sort === 'price-high')products.sort((a, b) => b.price - a.price)
  if (sort === 'discount')  products.sort((a, b) => pct(a.price,a.mrp) - pct(b.price,b.mrp))

  const clearFilters = () => { setCat('All'); setSkin(''); setSearchQ(''); setPriceMax(2000) }
  const hasFilter = catFilter !== 'All' || skinFilter || searchQ || priceMax < 2000

  return (
    <div className="shop-page page-enter">
      {/* HERO STRIP */}
      <div className="shop-hero">
        <div className="section-wrap">
          <h1 className="shop-hero-title">All <span>Products</span></h1>
          <p className="shop-hero-sub">{products.length} products found {searchQ && `for "${searchQ}"`}</p>
        </div>
      </div>

      <div className="section-wrap shop-body">
        {/* TOOLBAR */}
        <div className="shop-toolbar">
          <div className="toolbar-left">
            <button className={`filter-toggle ${showFilter?'active':''}`} onClick={() => setShowFilter(!showFilter)}>
              <Icon name="filter" size={16}/> Filters {hasFilter && <span className="filter-dot"/>}
            </button>
            <div className="cat-pills">
              {CATEGORIES.map(c => (
                <button key={c} className={`cat-pill ${catFilter===c?'active':''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="toolbar-right">
            <span className="results-count">{products.length} results</span>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="popular">Most Popular</option>
              <option value="rating">Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="discount">Best Discount</option>
            </select>
          </div>
        </div>

        {/* FILTER PANEL */}
        {showFilter && (
          <div className="filter-panel fade-in">
            <div className="filter-group">
              <div className="filter-label">Search</div>
              <div className="filter-search">
                <Icon name="search" size={15}/>
                <input placeholder="Product, brand…" value={searchQ} onChange={e => setSearchQ(e.target.value)}/>
              </div>
            </div>
            <div className="filter-group">
              <div className="filter-label">Skin Type</div>
              <div className="filter-options">
                {['', ...Object.keys(SKIN_QUIZ)].map(s => (
                  <button key={s||'all'} className={`filter-option ${skinFilter===s?'active':''}`} onClick={() => setSkin(s)}>
                    {s || 'All Skin Types'}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <div className="filter-label">Max Price: ₹{priceMax}</div>
              <input type="range" min="200" max="2000" step="100" value={priceMax}
                onChange={e => setPriceMax(Number(e.target.value))} className="price-slider"/>
            </div>
            {hasFilter && (
              <button className="clear-filters" onClick={clearFilters}>
                <Icon name="x" size={14}/> Clear All Filters
              </button>
            )}
          </div>
        )}

        {/* GRID */}
        {products.length === 0 ? (
          <div className="no-results">
            <div className="no-results-emoji">🔍</div>
            <h3>No products found</h3>
            <p>Try adjusting your filters or search term</p>
            <button className="btn-primary" style={{marginTop:'1rem'}} onClick={clearFilters}>Clear Filters</button>
          </div>
        ) : (
          <div className="shop-grid">
            {products.map(p => <ProductCard key={p._id} product={p} onClick={setSelected}/>)}
          </div>
        )}
      </div>

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)}/>}
    </div>
  )
}
