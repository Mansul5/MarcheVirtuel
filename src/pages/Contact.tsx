import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div className="pt-24 min-h-screen">
      {/* Header */}
      <section className="hero-gradient py-16 px-4 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <span className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-full inline-block mb-4">Contact</span>
          <h1 className="text-5xl font-black mb-4">Parlons-nous</h1>
          <p className="text-blue-100 text-lg">Notre équipe est disponible 6j/7 pour répondre à vos questions et vous accompagner dans vos achats.</p>
        </div>
      </section>

      {/* Quick contact cards */}
      <section className="py-10 px-4 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: '📞',
              title: 'Téléphone',
              value: '+221 77 730 93 46',
              sub: 'Lun-Sam 8h-20h',
              href: 'tel:221777309346',
              color: 'text-blue-600',
              bg: 'bg-blue-50',
            },
            {
              icon: '💬',
              title: 'WhatsApp',
              value: '+221 77 730 93 46',
              sub: 'Réponse en moins d\'1h',
              href: 'https://wa.me/221777309346',
              color: 'text-green-600',
              bg: 'bg-green-50',
            },
            {
              icon: '📧',
              title: 'Email',
              value: 'contact@marchevirtuel.gmail.com',
              sub: 'Réponse sous 24h',
              href: 'mailto:contact@marchevirtuel.gmail.com',
              color: 'text-orange-600',
              bg: 'bg-orange-50',
            },
          ].map((c) => (
            <a
              key={c.title}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`${c.bg} rounded-2xl p-6 flex items-start gap-4 card-hover no-underline`}
            >
              <span className="text-3xl">{c.icon}</span>
              <div>
                <p className="text-gray-500 text-xs font-medium mb-0.5">{c.title}</p>
                <p className={`font-bold text-sm ${c.color}`}>{c.value}</p>
                <p className="text-gray-500 text-xs mt-0.5">{c.sub}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">Envoyez-nous un message</h2>
            <p className="text-gray-500 text-sm mb-8">Demande de devis, question produit, SAV — nous répondons sous 24h.</p>

            {sent ? (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-green-800 font-bold text-xl mb-2">Message envoyé !</h3>
                <p className="text-green-600 text-sm">Nous vous répondrons dans les plus brefs délais. Vous pouvez aussi nous contacter directement par WhatsApp.</p>
                <button onClick={() => setSent(false)} className="mt-5 text-green-700 font-semibold text-sm hover:underline">
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nom complet *</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ex : Amina Traoré"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Téléphone / WhatsApp *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+225 07 00 00 00 00"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="votre@email.com"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Sujet *</label>
                  <select
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all text-gray-700"
                  >
                    <option value="">Choisir un sujet</option>
                    <option>Demande de devis</option>
                    <option>Information produit</option>
                    <option>Service après-vente</option>
                    <option>Commande & Livraison</option>
                    <option>Garantie</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Décrivez votre demande en détail..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all hover:scale-[1.01] text-lg shadow-lg shadow-blue-600/20"
                >
                  Envoyer le message
                </button>
              </form>
            )}
          </div>

          {/* Info + Map */}
          <div className="space-y-6">
            {/* Address */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </span>
                Notre showroom
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-400 text-xs font-medium mb-0.5">Adresse</p>
                  <p className="text-gray-700 font-medium">Plateau, <br />Dakar, Centre ville</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-medium mb-0.5">Horaires</p>
                  <p className="text-gray-700 font-medium">Lun - Sam : 8h - 20h<br />Dimanche : 10h - 17h</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-medium mb-0.5">Téléphone</p>
                  <p className="text-gray-700 font-medium">+221 77 730 93 46</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs font-medium mb-0.5">Email</p>
                  <p className="text-gray-700 font-medium">contact@marchevirtuel.gmail.com</p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden bg-gray-200 h-64 relative">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=700&h=400&fit=crop&auto=format"
                alt="Localisation Marché virtuel "
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/50 flex items-center justify-center">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-gray-800 font-bold px-6 py-3 rounded-2xl flex items-center gap-2 hover:bg-gray-100 transition-colors shadow-lg"
                >
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  Voir sur Google Maps
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-gray-800 mb-4">Réseaux sociaux</h3>
              <div className="flex gap-3 flex-wrap">
                {[
                  { name: 'Facebook', color: 'bg-blue-600', icon: 'f' },
                  { name: 'Instagram', color: 'bg-gradient-to-br from-purple-600 to-orange-500', icon: '📷' },
                  { name: 'TikTok', color: 'bg-black', icon: '♪' },
                  { name: 'YouTube', color: 'bg-red-600', icon: '▶' },
                  { name: 'WhatsApp', color: 'bg-green-500', icon: '💬' },
                ].map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    className={`${s.color} text-white font-semibold text-sm px-4 py-2 rounded-xl flex items-center gap-2 hover:opacity-90 transition-opacity`}
                  >
                    <span>{s.icon}</span>
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
