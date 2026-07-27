const express = require('express')
const cors = require('cors')
const { PrismaClient } = require('@prisma/client')

const app = express()
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3001

app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: { images: true, category: true, variants: true },
    })

    const formatted = products.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category.slug,
      subcategory: p.category.slug, // temporaire, tant qu'il n'y a pas de vraie sous-catégorie
      price: Number(p.price),
      originalPrice: p.specs?.prixOriginal ?? undefined,
      image: p.images[0]?.url ?? '',
      images: p.images.map((img) => img.url),
      badge: undefined,
      rating: 5,
      reviews: 0,
      inStock: true,
      description: p.description,
      specs: p.specs ?? {},
    }))

    res.json(formatted)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Erreur lors de la récupération des produits' })
  }
})

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`)
})