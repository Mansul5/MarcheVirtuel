import { useState, useEffect } from 'react'
import type { Page , Product} from '../types'
//import { products } from '../data'
import ProductCard from '../components/ProductCard'
import { formatPrice } from '../components/ProductCard'

interface PromotionsProps {
  navigate: (page: Page, productId?: number) => void
}

function useCountdown(target: Date) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now())
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [target])
  return time
}

function TimeBox({ val, label }: { val: number; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-gray-900 text-white text-3xl font-black w-16 h-16 rounded-2xl flex items-center justify-center tabular-nums">
        {String(val).padStart(2, '0')}
      </div>
      <p className="text-xs text-gray-500 mt-1 font-medium">{label}</p>
    </div>
  )
}

/*export default function Promotions({ navigate }: PromotionsProps) {
  const dealEnd = new Date(Date.now() + 8 * 3600000 + 34 * 60000 + 12000)
  const countdown = useCountdown(dealEnd)

  const promoProducts = products.filter((p) => p.isPromo)
  const featuredDeal = promoProducts[0]*/

  export default function Promotions({ navigate }: PromotionsProps) {
  const dealEnd = new Date(Date.now() + 8 * 3600000 + 34 * 60000 + 12000)
  const countdown = useCountdown(dealEnd)

  const [products, setProducts] = useState<Product[]>([])

 useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then(setProducts)
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);

  const promoProducts = products.filter((p) => !!p.originalPrice)
  const featuredDeal = promoProducts[0]

  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="orange-gradient py-16 px-4 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4">
            🔥 SOLDES Magual 2026
          </span>
          <h1 className="text-5xl md:text-6xl font-black mb-4">
            Jusqu'à<br /><span className="text-yellow-300">-40% de réduction</span>
          </h1>
          <p className="text-white/80 text-lg mb-2">Sur une sélection de produits premium · Offre limitée</p>
          <p className="text-white/60 text-sm">Valable jusqu'au 31 août 2026</p>
        </div>
      </section>

      {/* Deal of the day */}
      {featuredDeal && (
        <section className="py-10 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-gray-100">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-56 h-56 rounded-2xl overflow-hidden bg-gray-50 shrink-0">
                  <img src={featuredDeal.image} alt={featuredDeal.name} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-black px-3 py-1 rounded-full">
                    -{Math.round(((featuredDeal.originalPrice! - featuredDeal.price) / featuredDeal.originalPrice!) * 100)}%
                  </span>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span className="text-orange-500 font-bold text-xs uppercase tracking-widest">⏱ Offre du jour</span>
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 mt-1 mb-3">{featuredDeal.name}</h2>
                  <div className="flex items-baseline gap-3 justify-center md:justify-start mb-4">
                    <span className="text-3xl font-black text-blue-600">{formatPrice(featuredDeal.price)}</span>
                    {featuredDeal.originalPrice && (
                      <span className="text-xl text-gray-400 line-through">{formatPrice(featuredDeal.originalPrice)}</span>
                    )}
                  </div>
                  <p className="text-gray-500 text-sm mb-6">Fin de l'offre dans :</p>
                  <div className="flex items-center gap-3 justify-center md:justify-start mb-6">
                    <TimeBox val={countdown.h} label="Heures" />
                    <span className="text-2xl font-black text-gray-400 mb-5">:</span>
                    <TimeBox val={countdown.m} label="Min" />
                    <span className="text-2xl font-black text-gray-400 mb-5">:</span>
                    <TimeBox val={countdown.s} label="Sec" />
                  </div>
                  <button
                    onClick={() => navigate('product', featuredDeal.id)}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-2xl transition-all hover:scale-105"
                  >
                    Saisir l'offre →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All promo products */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-black text-gray-900">Toutes les promotions</h2>
              <p className="text-gray-500 text-sm mt-1">{promoProducts.length} offres en cours</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {promoProducts.map((p) => (
              <ProductCard key={p.id} product={p} onView={(id) => navigate('product', id)} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="py-14 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-3">Paiement en 3x sans frais</h2>
          <p className="text-blue-100 text-lg mb-6">
            Pour tout achat supérieur à 300 000 FCFA, payez en 3 mensualités sans intérêt.
            Disponible sur Mobile Money, carte bancaire et virement.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="bg-white text-blue-600 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-colors text-lg"
          >
            En savoir plus
          </button>
        </div>
      </section>
    </div>
  )
}
