import { services } from '../data'
import type { Page } from '../types'

interface ServicesProps {
  navigate: (page: Page) => void
}

const colorMap: Record<string, { bg: string; text: string; border: string; btn: string }> = {
  blue:   { bg: 'bg-blue-50',   text: 'text-blue-600',   border: 'border-blue-100',   btn: 'bg-blue-600 hover:bg-blue-700' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100', btn: 'bg-orange-500 hover:bg-orange-600' },
  green:  { bg: 'bg-green-50',  text: 'text-green-600',  border: 'border-green-100',  btn: 'bg-green-600 hover:bg-green-700' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100', btn: 'bg-purple-600 hover:bg-purple-700' },
}

export default function Services({ navigate }: ServicesProps) {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="hero-gradient py-20 px-4 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4">Nos Services</span>
          <h1 className="text-5xl md:text-6xl font-black mb-4">Un service<br /><span className="text-orange-400">complet</span></h1>
          <p className="text-blue-100 text-lg">De la livraison à l'installation, du SAV à la garantie étendue — nous vous accompagnons à chaque étape.</p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const colors = colorMap[service.color]
            return (
              <div key={service.title} className={`rounded-3xl p-8 border ${colors.border} ${colors.bg} card-hover`}>
                <div className="flex items-start gap-5 mb-6">
                  <div className="text-5xl">{service.icon}</div>
                  <div>
                    <h3 className="text-xl font-black text-gray-900">{service.title}</h3>
                    <span className={`text-sm font-semibold ${colors.text}`}>{service.subtitle}</span>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-gray-700 text-sm">
                      <svg className={`w-4 h-4 ${colors.text} shrink-0`} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate('contact')}
                  className={`${colors.btn} text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm`}
                >
                  En savoir plus →
                </button>
              </div>
            )
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Comment ça marche ?</h2>
            <p className="text-gray-500 mt-3">De la commande à la satisfaction, en 4 étapes simples</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { step: '01', icon: '🛍️', title: 'Choisissez', desc: 'Sélectionnez votre produit en ligne ou dans notre showroom' },
              { step: '02', icon: '💳', title: 'Payez', desc: 'Espèces, Mobile Money, carte ou paiement en 3x sans frais' },
              { step: '03', icon: '🚚', title: 'Livraison', desc: 'Livraison rapide et soignée à votre domicile ou bureau' },
              { step: '04', icon: '😊', title: 'Profitez', desc: 'Installation, configuration et SAV disponibles si besoin' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl mx-auto">
                    {item.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-black w-6 h-6 rounded-full flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gray-900 rounded-3xl p-8 md:p-12 text-white grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-black mb-4">Zone de couverture</h2>
              <p className="text-gray-400 mb-6">Nous livrons dans les 14 région du Sénégal avec nos équipes dédiées.</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Dakar',
                  'Diourbel',
                  'Fatick',
                  'Kaffrine',
                  'Kaolack',
                  'Kédougou',
                  'Kolda',
                  'Louga',
                  'Matam',
                  'Saint-louis',
                  'Sédhiou',
                  'Tambacounda',
                  'Thiès',
                  'Ziguinchor',


                ].map((country) => (
                  <div key={country} className="flex items-center gap-2 text-gray-300 text-sm">
                    <svg className="w-3 h-3 text-green-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {country}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center">
              <div className="text-8xl mb-4">🌍</div>
              <p className="text-gray-400 text-sm">Contactez-nous pour les tarifs de livraison selon votre pays</p>
              <a
                href="https://wa.me/221777309346"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-2xl transition-colors"
              >
                Demander un tarif WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
