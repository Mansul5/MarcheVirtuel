import { useState } from 'react'
import { faqs } from '../data'
import type { Page } from '../types'

interface FAQProps {
  navigate: (page: Page) => void
}

export default function FAQ({ navigate }: FAQProps) {
  const [openItem, setOpenItem] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = ['all', ...faqs.map((f) => f.category)]

  const filtered = activeCategory === 'all'
    ? faqs
    : faqs.filter((f) => f.category === activeCategory)

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="bg-gray-50 py-16 px-4 border-b border-gray-100">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Centre d'aide</span>
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-4">Questions fréquentes</h1>
          <p className="text-gray-500 text-lg">Trouvez rapidement les réponses à vos questions.</p>
          <div className="relative mt-6 max-w-md mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              placeholder="Rechercher dans la FAQ..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 bg-white"
            />
          </div>
        </div>
      </section>

      <section className="py-14 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'Toutes les questions' : cat}
              </button>
            ))}
          </div>

          {/* FAQ accordions */}
          <div className="space-y-6">
            {filtered.map((group) => (
              <div key={group.category}>
                <h2 className="text-lg font-black text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  {group.category}
                </h2>
                <div className="space-y-2">
                  {group.items.map((item, idx) => {
                    const key = `${group.category}-${idx}`
                    const isOpen = openItem === key
                    return (
                      <div
                        key={key}
                        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenItem(isOpen ? null : key)}
                          className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                        >
                          <span className="font-semibold text-gray-800 text-sm md:text-base">{item.q}</span>
                          <div className={`w-6 h-6 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </div>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 border-t border-gray-50">
                            <p className="text-gray-600 text-sm leading-relaxed pt-4">{item.a}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Contact prompt */}
          <div className="mt-14 bg-blue-50 rounded-3xl p-8 text-center">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Vous n'avez pas trouvé votre réponse ?</h3>
            <p className="text-gray-600 text-sm mb-6">Notre équipe est disponible 6j/7 pour répondre à toutes vos questions.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://wa.me/2250700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-2xl transition-colors text-sm"
              >
                WhatsApp
              </a>
              <button
                onClick={() => navigate('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-2xl transition-colors text-sm"
              >
                Formulaire de contact
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
