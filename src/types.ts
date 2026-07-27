export type Page =
  | 'home'
  | 'catalogue'
  | 'product'
  | 'electronics'
  | 'mattresses'
  | 'promotions'
  | 'about'
  | 'services'
  | 'faq'
  | 'contact'

export interface Product {
  id: number
  name: string
  category: /*electronics*/'electromenager' | 'literie'
  subcategory: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  badge?: 'Nouveau' | 'Promo' | 'Meilleure vente'
  rating: number
  reviews: number
  inStock: boolean
  description: string
  specs: Record<string, string>
  isPromo?: boolean
}

export interface NavProps {
  currentPage: Page
  navigate: (page: Page, productId?: number) => void
}
