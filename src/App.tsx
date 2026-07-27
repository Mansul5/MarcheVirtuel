import { useState, useEffect } from 'react'
import type { Page } from './types'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalogue from './pages/Catalogue'
import ProductDetail from './pages/ProductDetail'
import Electronics from './pages/Electronics'
import Mattresses from './pages/Mattresses'
import Promotions from './pages/Promotions'
import About from './pages/About'
import Services from './pages/Services'
import FAQ from './pages/FAQ'
import Contact from './pages/Contact'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [selectedProductId, setSelectedProductId] = useState<number>(1)
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigate = (page: Page, productId?: number) => {
    setCurrentPage(page)
    if (productId !== undefined) setSelectedProductId(productId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home navigate={navigate} />
      case 'catalogue':
        return <Catalogue navigate={navigate} />
      case 'product':
        return <ProductDetail productId={selectedProductId} navigate={navigate} />
      case 'electronics':
        return <Electronics navigate={navigate} />
      case 'mattresses':
        return <Mattresses navigate={navigate} />
      case 'promotions':
        return <Promotions navigate={navigate} />
      case 'about':
        return <About navigate={navigate} />
      case 'services':
        return <Services navigate={navigate} />
      case 'faq':
        return <FAQ navigate={navigate} />
      case 'contact':
        return <Contact />
      default:
        return <Home navigate={navigate} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} navigate={navigate} />

      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer navigate={navigate} />

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/221777309346?text=Bonjour%20MarcheVirtuel%2C%20je%20voudrais%20des%20informations%20sur%20vos%20produits."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Contacter sur WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.116 1.522 5.847L.057 23.882a.5.5 0 00.606.606l6.07-1.474A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.95 9.95 0 01-5.07-1.38l-.36-.214-3.752.911.933-3.687-.235-.38A9.952 9.952 0 012 12c0-5.514 4.486-10 10-10s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </a>

      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="scroll-top-btn"
          aria-label="Retour en haut"
        >
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  )
}
