import { useState, useEffect } from 'react'
import type { Page, Product } from '../types'
import ProductCard from '../components/ProductCard'

interface MattressesProps {
  navigate: (page: Page, productId?: number) => void
}

export default function Mattresses({ navigate }: MattressesProps) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then(setProducts)
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);
  const filtered = products.filter((p) => p.category === 'literie')

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1400&h=500&fit=crop&auto=format"
          alt="Matelas et literie"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/30" />
        <div className="absolute inset-0 flex items-center px-6 md:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <span className="text-orange-400 font-bold text-sm uppercase tracking-widest mb-3 block">Univers Literie</span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
              Matelas &<br /><span className="text-gray-300">Literie</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl">
              Un matelas confortable, disponible dans toutes les dimensions et épaisseurs.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900">Notre collection literie</h2>
              <p className="text-gray-500 text-sm mt-1">{filtered.length} produit{filtered.length !== 1 ? 's' : ''}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onView={(id) => navigate('product', id)} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p className="text-4xl mb-3">😴</p>
              <p>Aucun produit dans cette catégorie pour le moment</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}