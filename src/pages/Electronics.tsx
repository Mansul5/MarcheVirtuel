import { useState, useEffect } from 'react'
import type { Page, Product } from '../types'
import ProductCard from '../components/ProductCard'

interface ElectronicsProps {
  navigate: (page: Page, productId?: number) => void
}

export default function Electronics({ navigate }: ElectronicsProps) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then(setProducts)
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);

  const filtered = products.filter((p) => p.category === 'electromenager')

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src="https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/frigomaronBois.jpeg"
          alt="Électroménager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40" />
        <div className="absolute inset-0 flex items-center px-6 md:px-12">
          <div className="max-w-7xl mx-auto w-full">
            <span className="text-orange-400 font-bold text-sm uppercase tracking-widest mb-3 block">Univers Électroménager</span>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">
              Électroménager<br /><span className="text-blue-300">Qualité & Fiabilité</span>
            </h1>
            <p className="text-white/70 text-lg max-w-xl">
              Réfrigérateurs, congélateurs, cuisinières et plus — des appareils fiables pour votre quotidien.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900">Tous les produits électroménagers</h2>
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
              <p className="text-4xl mb-3">📭</p>
              <p>Aucun produit dans cette catégorie pour le moment</p>
            </div>
          )}
        </div>
      </section>

      {/* Info banner */}
      <section className="bg-blue-600 py-12 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-white text-center">
          {[
            { icon: '✅', title: 'Produits de qualité', desc: 'Appareils fiables et garantis' },
            { icon: '🚚', title: 'Livraison rapide', desc: 'Livraison dans les meilleurs délais' },
            { icon: '🛡️', title: 'Garantie', desc: "Garantie sur tous nos produits" },
          ].map((item) => (
            <div key={item.title}>
              <div className="text-3xl mb-2">{item.icon}</div>
              <h3 className="font-bold text-lg">{item.title}</h3>
              <p className="text-blue-100 text-sm mt-1">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}