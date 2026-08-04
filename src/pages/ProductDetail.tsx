import { useState , useEffect} from 'react'
import type { Page, Product } from '../types'
/*import { products } from '../data'*/
import ProductCard from '../components/ProductCard'
import { formatPrice } from '../components/ProductCard'

interface ProductDetailProps {
  productId: number
  navigate: (page: Page, productId?: number) => void
}

function Stars({ rating, count }: { rating: number; count?: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg key={s} className={`w-5 h-5 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-gray-700 font-semibold">{rating}</span>
      {count && <span className="text-gray-400 text-sm">({count} avis)</span>}
    </div>
  )
}

export default function ProductDetail({ productId, navigate }: ProductDetailProps) {
  /*const product = products.find((p) => p.id === productId) || products[0]
  const [activeImage, setActiveImage] = useState(0)
  const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc')

  const similar = products
    .filter((p) => p.subcategory === product.subcategory && p.id !== product.id)
    .slice(0, 4)*/
    const [allProducts, setAllProducts] = useState<Product[]>([])
const [activeImage, setActiveImage] = useState(0)
const [activeTab, setActiveTab] = useState<'desc' | 'specs'>('desc')

useEffect(() => {
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then(setAllProducts)
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);

const product = allProducts.find((p) => p.id === productId) || allProducts[0]

if (!product) {
  return <div className="pt-24 text-center text-gray-500">Chargement...</div>
}

const similar = product
  ? allProducts
      .filter((p) => p.subcategory === product.subcategory && p.id !== product.id)
      .slice(0, 4)
  : []

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const whatsappMsg = encodeURIComponent(`Bonjour, je suis intéressé par le produit : ${product.name} à ${formatPrice(product.price)}. Pouvez-vous me donner plus d'informations ?`)

  
  return (
    <div className="pt-24 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-gray-500">
          <button onClick={() => navigate('home')} className="hover:text-blue-600 transition-colors">Accueil</button>
          <span>/</span>
          <button onClick={() => navigate('catalogue')} className="hover:text-blue-600 transition-colors">Catalogue</button>
          <span>/</span>
          <span className="text-gray-900 font-medium capitalize">{product.subcategory}</span>
          <span>/</span>
          <span className="text-gray-700 truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-50">
              <img
                src={product.images[activeImage] || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1.5 rounded-full ${
                  product.badge === 'Nouveau' ? 'bg-blue-600' : product.badge === 'Promo' ? 'bg-orange-500' : 'bg-green-600'
                }`}>
                  {product.badge}
                </span>
              )}
              {discount > 0 && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-black px-3 py-1.5 rounded-full">
                  -{discount}%
                </span>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                      activeImage === idx ? 'border-blue-600' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wide mb-1 capitalize">
              {product.subcategory.replace('-', ' ')}
            </p>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight mb-4">{product.name}</h1>

            <Stars rating={product.rating} count={product.reviews} />

            <div className="flex items-baseline gap-3 my-6">
              <span className="text-4xl font-black text-blue-600">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded-lg">
                    Économisez {formatPrice(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
              product.inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}>
              <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500 animate-pulse' : 'bg-red-400'}`} />
              {product.inStock ? 'En stock · Livraison 24-48h' : 'Rupture de stock'}
            </div>

            {/* Key specs preview */}
            <div className="bg-gray-50 rounded-2xl p-5 mb-6">
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(product.specs).slice(0, 4).map(([key, val]) => (
                  <div key={key}>
                    <p className="text-gray-400 text-xs font-medium">{key}</p>
                    <p className="text-gray-800 text-sm font-semibold leading-snug">{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/221777309346?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-2xl text-lg transition-all hover:scale-[1.02] shadow-lg shadow-green-500/30"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.606.606l6.07-1.474A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.95 9.95 0 01-5.07-1.38l-.36-.214-3.752.911.933-3.687-.235-.38A9.952 9.952 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10z" />
                </svg>
                Commander via WhatsApp
              </a>
              <button
                onClick={() => navigate('contact')}
                className="flex items-center justify-center gap-2 w-full border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3.5 rounded-2xl transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Demander un devis
              </button>
            </div>

            {/* Guarantees */}
            <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-gray-100">
              {['✓ Garantie officielle', '✓ Livraison 24-48h', '✓ Retour 14 jours', '✓ Paiement sécurisé'].map((g) => (
                <span key={g} className="text-xs text-gray-500 font-medium">{g}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-14">
          <div className="flex gap-1 bg-gray-100 rounded-2xl p-1 w-fit mb-8">
            {(['desc', 'specs'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'desc' ? 'Description' : 'Caractéristiques'}
              </button>
            ))}
          </div>

          {activeTab === 'desc' ? (
            <div className="max-w-3xl">
              <p className="text-gray-700 text-base leading-relaxed">{product.description}</p>
            </div>
          ) : (
            <div className="max-w-3xl bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              {Object.entries(product.specs).map(([key, val], idx) => (
                <div key={key} className={`flex gap-6 px-6 py-4 ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                  <span className="w-48 shrink-0 text-gray-500 text-sm font-medium">{key}</span>
                  <span className="text-gray-800 text-sm">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Similar products */}
        {similar.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Produits similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {similar.map((p) => (
                <ProductCard key={p.id} product={p} onView={(id) => navigate('product', id)} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
