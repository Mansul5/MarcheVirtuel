import { stats } from '../data'
import type { Page } from '../types'

interface AboutProps {
  navigate: (page: Page) => void
}

const timeline = [
  { year: '2014', event: 'Ouverture du premier showroom à Plateau, Abidjan avec 50 produits' },
  { year: '2016', event: 'Partenariat officiel avec Samsung et LG pour la Côte d\'Ivoire' },
  { year: '2018', event: 'Lancement de la gamme literie et expansion à 3 villes' },
  { year: '2020', event: 'Devenir revendeur Apple agréé et ouverture de la boutique en ligne' },
  { year: '2022', event: 'Extension dans 8 pays d\'Afrique de l\'Ouest · 10 000ème client' },
  { year: '2024', event: 'Nouveau showroom de 2 000m² · Lancement du service installation premium' },
]

const values = [
  { icon: '🏆', title: 'Excellence', desc: 'Nous ne proposons que des produits de la plus haute qualité, sélectionnés rigoureusement auprès des meilleures marques mondiales.' },
  { icon: '🤝', title: 'Confiance', desc: 'Notre réputation est fondée sur des années de service honnête et transparent. Vos intérêts passent toujours en premier.' },
  { icon: '💡', title: 'Innovation', desc: 'Nous sommes toujours à l\'avant-garde des nouvelles technologies pour vous offrir ce qui se fait de mieux.' },
  { icon: '🌍', title: 'Impact local', desc: 'Fiers de notre ancrage africain, nous contribuons au développement économique local à travers nos emplois et partenariats.' },
]

export default function About({ navigate }: AboutProps) {
  return (
    <div className="pt-24 min-h-screen">
      {/* Hero */}
      <section className="relative h-80 md:h-[500px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&h=600&fit=crop&auto=format"
          alt="Notre showroom"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
          <span className="text-orange-400 font-bold text-sm uppercase tracking-widest mb-3 block">Notre histoire</span>
          <h1 className="text-4xl md:text-6xl font-black text-white">
            10 ans d'excellence<br /><span className="text-blue-300">technologique</span>
          </h1>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-blue-600 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-black text-orange-300">{stat.value}</div>
              <div className="text-blue-100 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Qui sommes-nous</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-6">
              Votre partenaire technologique de confiance en Afrique
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Fondée en 2014 à Abidjan, TechLuxe est devenue en 10 ans la référence incontournable pour l'achat d'électronique premium et d'articles de literie haut de gamme en Afrique de l'Ouest.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Revendeurs officiels de Samsung, Apple, LG, Sony et d'autres grandes marques, nous garantissons l'authenticité et la qualité de chaque produit. Notre showroom de 2 000 m² vous invite à découvrir et tester tous nos produits dans les meilleures conditions.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-2xl p-4">
                <div className="text-blue-600 font-black text-xl mb-1">Notre mission</div>
                <p className="text-gray-600 text-sm">Rendre l'excellence accessible à tous en Afrique.</p>
              </div>
              <div className="bg-orange-50 rounded-2xl p-4">
                <div className="text-orange-600 font-black text-xl mb-1">Notre vision</div>
                <p className="text-gray-600 text-sm">Être le leader de l'électronique premium en Afrique subsaharienne.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden h-56 col-span-2">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=350&fit=crop&auto=format"
                alt="Notre équipe"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-40">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=350&h=250&fit=crop&auto=format"
                alt="Notre bureau"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-40">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=350&h=250&fit=crop&auto=format"
                alt="Showroom"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Ce qui nous guide</span>
            <h2 className="section-title mt-2">Nos valeurs</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 card-hover">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="text-gray-900 font-bold text-lg mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Notre parcours</span>
            <h2 className="section-title mt-2">10 ans d'histoire</h2>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-200" />
            <div className="space-y-8">
              {timeline.map((item, idx) => (
                <div key={item.year} className={`flex items-center gap-6 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`flex-1 text-right ${idx % 2 !== 0 ? 'text-left' : ''}`}>
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 inline-block max-w-xs">
                      <p className="text-gray-700 text-sm leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center z-10 shrink-0">
                      <span className="text-white font-black text-sm">{item.year}</span>
                    </div>
                  </div>
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 hero-gradient text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black mb-4">Rejoignez notre communauté</h2>
          <p className="text-blue-100 mb-8">Plus de 15 000 clients nous font confiance. Découvrez pourquoi TechLuxe est la référence.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('catalogue')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-2xl transition-colors"
            >
              Explorer nos produits
            </button>
            <button
              onClick={() => navigate('contact')}
              className="glass text-white font-bold px-8 py-4 rounded-2xl hover:bg-white/20 transition-colors"
            >
              Nous contacter
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
