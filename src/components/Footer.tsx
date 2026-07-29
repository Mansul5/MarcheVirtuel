import type { Page } from '../types'

interface FooterProps {
  navigate: (page: Page) => void
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter strip */}
      <div className="bg-blue-600 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-white text-2xl font-bold mb-2">Restez informé des meilleures offres</h3>
          <p className="text-blue-100 text-sm mb-6">Inscrivez-vous à notre newsletter et recevez les promotions en avant-première</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 rounded-xl text-sm text-gray-900 outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
            >
              S'inscrire
            </button>
          </form>
          <p className="text-blue-200 text-xs mt-3">Pas de spam · Désinscription en 1 clic</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              
              

              <img
          src="https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/sign/logo/WhatsApp%20Image%202026-07-26%20at%2020.47.43.jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8xMGE5NjRjNC1mMDMxLTQ2MzMtOGVkZC05ODY4ZDE1ZGFiYjEiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJsb2dvL1doYXRzQXBwIEltYWdlIDIwMjYtMDctMjYgYXQgMjAuNDcuNDMuanBlZyIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODUxNzQ4NDksImV4cCI6MjEwMDUzNDg0OX0.UDblunfzAuhH2fJGkyxPt-2lywKf5owxpxiKgM-lby0"
          alt="Logo"
          className="w-8 h-8 object-contain rounded-lg"
/>
             


              <span className="text-xl font-black text-white">Marché<span className="text-blue-400">Virtuel</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Votre partenaire de confiance pour l'électronique premium et les articles de literie haut de gamme en Afrique de l'Ouest.
            </p>
            <div className="flex gap-3">
              {['facebook', 'instagram', 'twitter', 'tiktok', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label={social}
                >
                  <span className="text-xs font-bold text-gray-400 hover:text-white">
                    {social === 'facebook' ? 'f' : social === 'instagram' ? 'in' : social === 'twitter' ? 'X' : social === 'tiktok' ? 'tt' : 'yt'}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Liens rapides</h4>
            <ul className="space-y-2.5">
              {([
                ['Accueil', 'home'],
                ['Catalogue', 'catalogue'],
                ['Promotions', 'promotions'],
                ['Services', 'services'],
                ['À propos', 'about'],
                ['Contact', 'contact'],
                ['FAQ', 'faq'],
              ] as [string, Page][]).map(([label, page]) => (
                <li key={page}>
                  <button
                    onClick={() => navigate(page)}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-flex items-center gap-1.5 group"
                  >
                    <svg className="w-3 h-3 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Catégories</h4>
            <ul className="space-y-2.5">
              {[
                
                'Électroménager',
                'Literie',
              ].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => navigate('catalogue')}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Plateau, Centre ville</p>
                  <p className="text-gray-400 text-sm">Dakar, Sénégal</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <a href="tel:+221777309346" className="text-gray-400 hover:text-white text-sm transition-colors">+221 77 730 93 46</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <a href="mailto:contact@marchevirtuel.gmail.com" className="text-gray-400 hover:text-white text-sm transition-colors">contact@marchevirtuel.gmail.com</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-600/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Lun – Sam : 8h00 – 20h00</p>
                  <p className="text-gray-400 text-sm">Dimanche : 10h00 – 17h00</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">© 2026 MarchéVirtuel. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Mentions légales</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Politique de confidentialité</a>
            <a href="#" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
