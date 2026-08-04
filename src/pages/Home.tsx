import { useEffect, useRef , useState } from 'react'
import type { Page, Product  } from '../types'
import { /*products,*/ categories, testimonials, brands, stats } from '../data'
import ProductCard from '../components/ProductCard'

interface HomeProps {
  navigate: (page: Page, productId?: number) => void
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} className={`w-4 h-4 ${s <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Home({ navigate }: HomeProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.classList.add('animate-fade-in-up')
    }
  }, [])

  // const popularProducts = products.slice(0, 8)
const [popularProducts, setPopularProducts] = useState<Product[]>([])


useEffect(() => {
  // Lit la variable d'environnement sur Render, ou retombe sur localhost en local
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

  fetch(`${API_URL}/api/products`)
    .then((res) => res.json())
    .then((data) => setPopularProducts(data.slice(0, 8)))
    .catch((err) => console.error('Erreur chargement produits:', err));
}, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/sign/logo/WhatsApp%20Image%202026-07-26%20at%2020.47.43.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8xMGE5NjRjNC1mMDMxLTQ2MzMtOGVkZC05ODY4ZDE1ZGFiYjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL1doYXRzQXBwIEltYWdlIDIwMjYtMDctMjYgYXQgMjAuNDcuNDMuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODUxNzQ4NDksImV4cCI6MjEwMDUzNDg0OX0.UDblunfzAuhH2fJGkyxPt-2lywKf5owxpxiKgM-lby0"
            alt="Marchevirtuel showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>

        {/* Animated shapes */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-32 w-full">
          <div className="max-w-2xl" ref={heroRef}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
              Revendeur officiel Samsung · Apple · LG · Sony
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              L'excellence<br />
              <span className="text-orange-400">technologique</span><br />
              à votre portée
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-10 leading-relaxed">
              électroménager et matelas premium. Qualité garantie, livraison rapide dans tout le Sénégal .
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('catalogue')}
                className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl text-lg transition-all duration-200 hover:scale-105 shadow-xl shadow-orange-500/30"
              >
                Découvrir les produits
              </button>
              <button
                onClick={() => navigate('contact')}
                className="glass text-white font-bold px-8 py-4 rounded-2xl text-lg hover:bg-white/20 transition-all duration-200"
              >
                Nous contacter
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-14">
              {stats.map((stat) => (
                <div key={stat.label} className="text-white">
                  <div className="text-3xl font-black text-orange-400">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50">
          <span className="text-xs">Défiler</span>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1">
            <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Promo banner */}
      <section className="orange-gradient py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-white">
            <span className="text-2xl">🎁</span>
            <div>
              <span className="font-bold text-lg">Soldes de Magal · Jusqu'à -40% sur une sélection</span>
              <span className="hidden md:inline text-white/80 ml-2 text-sm"> · Offre valable jusqu'au 31 août 2026</span>
            </div>
          </div>
          <button
            onClick={() => navigate('promotions')}
            className="bg-white text-orange-600 font-bold px-6 py-2.5 rounded-xl hover:bg-orange-50 transition-colors shrink-0 text-sm"
          >
            Voir les offres →
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Nos univers</span>
            <h2 className="section-title mt-2">Explorez nos catégories</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">De l'électronique haut de gamme aux matelas premium, découvrez notre sélection exclusive.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {/* Electronics mega card */}
            <div
              className="col-span-2 relative rounded-3xl overflow-hidden cursor-pointer group h-72"
              onClick={() => navigate('electronics')}
            >
              <img
                src="https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/frigomaronBois.jpeg"
                alt="Électronique"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">Électronique</div>
                <h3 className="text-white text-2xl font-black">frigos, cuisinières <br />& bien plus</h3>
                <span className="text-white/80 text-sm mt-1 flex items-center gap-1">
                  5+ produits <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </div>

            {/* Mattresses mega card */}
            <div
              className="col-span-2 relative rounded-3xl overflow-hidden cursor-pointer group h-72"
              onClick={() => navigate('mattresses')}
            >
              <img
                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=500&fit=crop&auto=format"
                alt="Matelas"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/20 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <div className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block">Literie</div>
                <h3 className="text-white text-2xl font-black">Matelas <br />premium</h3>
                <span className="text-white/80 text-sm mt-1 flex items-center gap-1">
                  1 produits , pluisieurs sizes <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </div>

            
      </div>
    </div>
        
      </section> 

      {/* Popular products */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">Tendances</span>
              <h2 className="section-title mt-1">Produits populaires</h2>
            </div>
            <button
              onClick={() => navigate('catalogue')}
              className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all text-sm"
            >
              Voir tout le catalogue
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {popularProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onView={(id) => navigate('product', id)}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate('catalogue')}
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold px-10 py-3.5 rounded-2xl transition-all duration-200"
            >
              Voir tous les produits
            </button>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Nos engagements</span>
            <h2 className="section-title mt-2">Pourquoi choisir Marché Virtuel ?</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '✅',
                title: 'Produits 100% Authentiques',
                desc: 'Revendeur officiel Samsung, Apple, LG, Sony. Tous nos produits sont originaux avec garantie constructeur internationale.',
              },
              {
                icon: '🚚',
                title: 'Livraison Express',
                desc: 'Livraison en 24-48h au Sénégal et dans les régions principales.',
              },
              {
                icon: '💳',
                title: 'Paiement Flexible',
                desc: 'Espèces, Mobile Money, carte bancaire ou paiement en 3x sans frais pour les achats +300 000 FCFA.',
              },
              {
                icon: '🛡️',
                title: 'SAV & Garantie',
                desc: 'Service après-vente disponible 6j/7. Extension de garantie jusqu\'à 3 ans disponible.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 card-hover text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-gray-900 font-bold text-base mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Electronics promo */}
            <div className="relative rounded-3xl overflow-hidden h-64 cursor-pointer group" onClick={() => navigate('electronics')}>
              <img
                src="https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/popecorne.jpeg"
                alt="machine pop corn "
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/30" />
              <div className="absolute inset-0 p-8 flex flex-col justify-center">
                <span className="text-orange-400 font-bold text-xs uppercase tracking-widest mb-2">Nouveautés</span>
                <h3 className="text-white text-3xl font-black mb-1">Machine pope corn<br />2026</h3>
                <p className="text-white/70 text-sm mb-4">pour tout vos besoin en terme de taille & plus</p>
                <span className="text-white font-semibold text-sm flex items-center gap-1">
                  Découvrir <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </div>

            {/* Mattress promo */}
            <div className="relative rounded-3xl overflow-hidden h-64 cursor-pointer group" onClick={() => navigate('mattresses')}>
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700&h=400&fit=crop&auto=format"
                alt="Literie"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/20" />
              <div className="absolute inset-0 p-8 flex flex-col justify-center">
                <span className="text-orange-400 font-bold text-xs uppercase tracking-widest mb-2">Sommeil de luxe</span>
                <h3 className="text-white text-3xl font-black mb-1">Matelas &<br />Literie</h3>
                <p className="text-white/70 text-sm mb-4">Jusqu'à -30% à venir </p>
                <span className="text-white font-semibold text-sm flex items-center gap-1">
                  Voir la collection <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-200 font-semibold text-sm uppercase tracking-wider">Ils nous font confiance</span>
            <h2 className="text-white text-3xl md:text-4xl font-black mt-2">Avis de nos clients</h2>
            <div className="flex items-center justify-center gap-2 mt-3">
              <Stars rating={5} />
              <span className="text-white/80 text-sm">4.9/5 · Plus de 1 200 avis vérifiés</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <Stars rating={t.rating} />
                <p className="text-white/90 text-sm leading-relaxed mt-3 mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 border-t border-white/20 pt-4">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-white font-semibold text-sm">{t.name}</p>
                    <p className="text-white/60 text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner brands */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-400 text-sm font-medium mb-8 uppercase tracking-wider">Marques officielles</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {brands.map((brand) => (
              <div key={brand.name} className="text-2xl font-black text-gray-300 hover:text-blue-600 transition-colors cursor-default brand-logo">
                {brand.logo}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
