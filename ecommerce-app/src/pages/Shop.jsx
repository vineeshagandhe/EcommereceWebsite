import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X, ChevronDown, SlidersHorizontal } from 'lucide-react'
import ProductCard from '../components/shop/ProductCard'
import products from '../data/products'

const CATEGORIES = ['All', ...new Set(products.map(p => p.category))]

const SORT_OPTIONS = [
  { value: 'default',    label: 'Featured'            },
  { value: 'price-asc',  label: 'Price: Low to High'  },
  { value: 'price-desc', label: 'Price: High to Low'  },
  { value: 'rating-desc',label: 'Highest Rated'       },
]

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [search,    setSearch]    = useState(searchParams.get('search') || '')
  const [category,  setCategory]  = useState('All')
  const [sortOrder, setSortOrder] = useState('default')

  // Sync URL search param on mount
  useEffect(() => {
    const q = searchParams.get('search')
    if (q) setSearch(q)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setSortOrder('default')
    setSearchParams({})
  }

  const isFiltered = search || category !== 'All' || sortOrder !== 'default'

  const filtered = products
    .filter(p => {
      const q = search.toLowerCase()
      const matchSearch = p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      const matchCat    = category === 'All' || p.category === category
      return matchSearch && matchCat
    })
    .sort((a, b) => {
      if (sortOrder === 'price-asc')  return a.price  - b.price
      if (sortOrder === 'price-desc') return b.price  - a.price
      if (sortOrder === 'rating-desc')return b.rating - a.rating
      return 0
    })

  return (
    <div className="min-h-screen bg-[#080010]">

      {/* ── Page Header ── */}
      <div className="bg-gradient-to-b from-[#180030] to-[#080010] pt-28 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-5">
            <SlidersHorizontal size={11} />
            Our Collection
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-4">
            Premium{' '}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Products
            </span>
          </h1>
          <p className="text-gray-400 text-lg">
            {products.length} curated products across {CATEGORIES.length - 1} categories
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">

        {/* ── Filter Bar ── */}
        <div className="py-7 flex flex-col sm:flex-row flex-wrap gap-4 items-start sm:items-center border-b border-white/5 mb-7">

          {/* Search input */}
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
            <input
              id="shop-search-input"
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products…"
              className="w-full pl-10 pr-9 py-2.5 glass-card rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              id="shop-sort-select"
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className="appearance-none glass-card pl-4 pr-10 py-2.5 rounded-xl text-white text-sm focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 cursor-pointer transition-all"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value} className="bg-gray-900 text-white">
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
          </div>

          {/* Reset */}
          {isFiltered && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white px-3 py-2 glass-card rounded-xl transition-all"
            >
              <X size={13} /> Reset filters
            </button>
          )}
        </div>

        {/* ── Category Chips ── */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              id={`category-chip-${cat.toLowerCase()}`}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
                  : 'glass-card text-gray-300 hover:text-white hover:border-violet-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-gray-500 text-sm mb-7">
          Showing{' '}
          <span className="text-white font-semibold">{filtered.length}</span>
          {' '}of {products.length} products
          {search && <span className="text-violet-400"> for "<em>{search}</em>"</span>}
        </p>

        {/* ── Product Grid ── */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="text-7xl mb-5">🔍</div>
            <h3 className="text-white text-2xl font-bold mb-3">No products found</h3>
            <p className="text-gray-400 mb-8 max-w-sm">
              Try adjusting your search terms or clearing the filters.
            </p>
            <button
              onClick={resetFilters}
              className="px-8 py-3 bg-violet-600 text-white font-semibold rounded-2xl hover:bg-violet-500 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
