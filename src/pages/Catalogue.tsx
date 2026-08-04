import { useState, useMemo, useEffect } from 'react'
import type { Page, Product } from '../types'
//import { products } from '../data'
import ProductCard from '../components/ProductCard'

interface CatalogueProps {
  navigate: (page: Page, productId?: number) => void
}

const subcats = ['Tous', 'electromenager', 'literie']
const sortOptions = [
  { value: 'popular', label: 'Les plus populaires' },
  { value: 'price-asc', label: 'Prix croissant' },
  { value: 'price-desc', label: 'Prix décroissant' },
  { value: 'rating', label: 'Meilleures notes' },
  { value: 'newest', label: 'Nouveautés' },
]

const ITEMS_PER_PAGE = 8

export default function Catalogue({ navigate }: CatalogueProps) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Tous')
  const [sort, setSort] = useState('popular')
  const [priceMax, setPriceMax] = useState(2000000)
  const [page, setPage] = useState(1)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [promoOnly, setPromoOnly] = useState(false)
  const [mobileFilters, setMobileFilters] = useState(false)

  const [products, setProducts] = useState<Product[]>([])

useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then(setProducts)
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);

  const filtered = useMemo(() => {
    let res = [...products]
    if (search) res = res.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.subcategory.includes(search.toLowerCase()))
    if (category !== 'Tous') res = res.filter((p) => p.subcategory === category)
    res = res.filter((p) => p.price <= priceMax)
    if (inStockOnly) res = res.filter((p) => p.inStock)
    if (promoOnly) res = res.filter((p) => p.isPromo)
    if (sort === 'price-asc') res.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') res.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') res.sort((a, b) => b.rating - a.rating)
    else if (sort === 'newest') res.sort((a, b) => b.id - a.id)
    return res
  }, [search, category, sort, priceMax, inStockOnly, promoOnly])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const resetFilters = () => {
    setSearch(''); setCategory('Tous'); setSort('popular')
    setPriceMax(2000000); setInStockOnly(false); setPromoOnly(false); setPage(1)
  }

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Catégorie</h3>
        <div className="space-y-1.5">
          {['Tous', 'electromenager', 'literie'].map((cat) => (
            <button
              key={cat}
              onClick={() => { setCategory(cat); setPage(1) }}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors capitalize ${
                category === cat ? 'bg-blue-600 text-white font-semibold' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat === 'Tous' ? 'Toutes catégories' : cat.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Budget maximum</h3>
        <input
          type="range"
          min={0}
          max={2000000}
          step={50000}
          value={priceMax}
          onChange={(e) => { setPriceMax(Number(e.target.value)); setPage(1) }}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between mt-2">
          <span className="text-xs text-gray-500">0 FCFA</span>
          <span className="text-xs font-semibold text-blue-600">{priceMax.toLocaleString('fr-FR')} FCFA</span>
        </div>
      </div>

      {/* Quick filters */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Filtres</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="accent-blue-600 rounded" />
            <span className="text-sm text-gray-600">En stock uniquement</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={promoOnly} onChange={(e) => setPromoOnly(e.target.checked)} className="accent-orange-500 rounded" />
            <span className="text-sm text-gray-600">En promotion</span>
          </label>
        </div>
      </div>

      <button onClick={resetFilters} className="w-full text-sm text-gray-500 hover:text-red-500 transition-colors text-left">
        ✕ Réinitialiser les filtres
      </button>
    </div>
  )

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-black text-gray-900 mb-1">Catalogue produits</h1>
          <p className="text-gray-500 text-sm">{filtered.length} produit{filtered.length !== 1 ? 's' : ''} trouvé{filtered.length !== 1 ? 's' : ''}</p>

          {/* Search bar */}
          <div className="relative mt-4 max-w-xl">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
              placeholder="Rechercher un produit, une marque..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all bg-gray-50"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-24">
              <FilterPanel />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {subcats.slice(0, 6).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setCategory(cat); setPage(1) }}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      category === cat ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    {cat === 'Tous' ? 'Tout' : cat}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setMobileFilters(!mobileFilters)}
                  className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
                  </svg>
                  Filtres
                </button>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="bg-white border border-gray-200 text-gray-700 text-sm rounded-xl px-3 py-2 focus:border-blue-400"
                >
                  {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>

            {/* Mobile filters */}
            {mobileFilters && (
              <div className="lg:hidden bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
                <FilterPanel />
              </div>
            )}

            {/* Grid */}
            {paginated.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} onView={(id) => navigate('product', id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-gray-700 font-bold text-lg mb-2">Aucun produit trouvé</h3>
                <p className="text-gray-500 text-sm mb-4">Essayez d'autres termes ou réinitialisez les filtres</p>
                <button onClick={resetFilters} className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm">
                  Réinitialiser
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-600 hover:border-blue-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-colors ${
                      p === page ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-400'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-600 hover:border-blue-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
