import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // ----------------------
  // Catégories
  // ----------------------
  const literie = await prisma.category.upsert({
    where: { slug: 'literie' },
    update: {},
    create: { name: 'Literie', slug: 'literie' },
  })

  const electromenager = await prisma.category.upsert({
    where: { slug: 'electromenager' },
    update: {},
    create: { name: 'Électroménager', slug: 'electromenager' },
  })

  // ----------------------
  // Électroménager (produits confirmés)
  // ----------------------

  const cuisiniere = await prisma.product.create({
    data: {
      name: 'Cuisinière 4 feux full option',
      slug: 'cuisiniere-4-feux-full-option-stcc-6060c',
      description: 'Référence STCC-6060C — cuisinière 4 feux, full option.',
      price: 120000,
      categoryId: electromenager.id,
      specs: { reference: 'STCC-6060C', feux: 4 },
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/microonde.jpeg' },
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/microondeblackbig.jpeg' },
        ],
      },
    },
  })

  const congelateur = await prisma.product.create({
    data: {
      name: 'Congélateur couché 400L noir',
      slug: 'congelateur-couche-400l-noir-stcc-387b',
      description: 'Référence STCC-387B — congélateur couché 400L, coloris noir.',
      price: 190000,
      categoryId: electromenager.id,
      specs: { reference: 'STCC-387B', capacite: '400L', couleur: 'noir' },
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/congelonoirouver.jpeg' },
        ],
      },
    },
  })

  const refrigerateur2Battants = await prisma.product.create({
    data: {
      name: 'Réfrigérateur 2 battants 138L',
      slug: 'refrigerateur-2-battants-138l-str-160h',
      description: 'Référence STR-160H — réfrigérateur 2 battants, 138L.',
      price: 110000,
      categoryId: electromenager.id,
      specs: { reference: 'STR-160H', capacite: '138L', type: '2 battants' },
      // Photo à confirmer avec la sœur — laissé vide pour le moment
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/frigolong.jpeg' },
        ],
      },
    },
  })

  const refrigerateurMiniBar = await prisma.product.create({
    data: {
      name: 'Réfrigérateur mini bar',
      slug: 'refrigerateur-mini-bar-str-67h',
      description: 'Référence STR-67H — réfrigérateur format mini bar.',
      price: 53000,
      categoryId: electromenager.id,
      specs: { reference: 'STR-67H', type: 'mini bar' },
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/refigerateurouvert.jpeg' },
        ],
      
    },
  },
  })

  const refrigerateurBois = await prisma.product.create({
    data: {
      name: 'Réfrigérateur 2 tiroirs bois 112L',
      slug: 'refrigerateur-2-tiroirs-bois-112l-stcb-145wh',
      description: 'Référence STCB-145WH — réfrigérateur 2 tiroirs, finition bois, 112L.',
      price: 95000,
      categoryId: electromenager.id,
      specs: { reference: 'STCB-145WH', capacite: '112L', finition: 'bois', tiroirs: 2 },
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/frigomaronBois.jpeg' },
        ],
      },
    },
  })

  const machinePopcorn = await prisma.product.create({
    data: {
      name: 'Machine à pop-corn grand modèle',
      slug: 'machine-pop-corn-grand-modele',
      description: 'Machine à pop-corn, grand modèle. Prix promo.',
      price: 120000,
      specs: { prixOriginal: 150000, modele: 'grand' },
      categoryId: electromenager.id,
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/popecorne.jpeg' },
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/electromenager/popecornevariant.jpeg' },
        ],
      },
    },
  })

  // ----------------------
  // Matelas (1 produit, 16 variantes)
  // ----------------------

  const matelas = await prisma.product.create({
    data: {
      name: 'Matelas',
      slug: 'matelas',
      description: 'Matelas disponible en 2 épaisseurs et plusieurs dimensions.',
      price: 130000, // prix de base (variante la moins chère), écrasé par chaque variante
      categoryId: literie.id,
      images: {
        create: [
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/matlas/matlas2.jpeg' },
          { url: 'https://izdugdkiytklmuzwdqjy.supabase.co/storage/v1/object/public/products/matlas/matlasblancrouleau.jpeg' },
        ],
      },
    },
  })

  const variantes25cm = [
    { label: '140x190 - 25cm', price: 130000 },
    { label: '140x200 - 25cm', price: 145000 },
    { label: '160x190 - 25cm', price: 145000 },
    { label: '160x200 - 25cm', price: 155000 },
    { label: '180x190 - 25cm', price: 155000 },
    { label: '180x200 - 25cm', price: 165000 },
    { label: '190x200 - 25cm', price: 175000 },
    { label: '200x200 - 25cm', price: 180000 },
  ]

  const variantes30cm = [
    { label: '140x190 - 30cm', price: 140000 },
    { label: '140x200 - 30cm', price: 150000 },
    { label: '160x190 - 30cm', price: 150000 },
    { label: '160x200 - 30cm', price: 160000 },
    { label: '180x190 - 30cm', price: 170000 },
    { label: '180x200 - 30cm', price: 185000 },
    { label: '190x200 - 30cm', price: 190000 },
    { label: '200x200 - 30cm', price: 195000 },
  ]

  for (const variante of [...variantes25cm, ...variantes30cm]) {
    await prisma.productVariant.create({
      data: {
        label: variante.label,
        price: variante.price,
        stock: 10, // valeur par défaut, à ajuster
        productId: matelas.id,
      },
    })
  }

  console.log('Seed terminé ✅')
  console.log({
    cuisiniere: cuisiniere.id,
    congelateur: congelateur.id,
    refrigerateur2Battants: refrigerateur2Battants.id,
    refrigerateurMiniBar: refrigerateurMiniBar.id,
    refrigerateurBois: refrigerateurBois.id,
    machinePopcorn: machinePopcorn.id,
    matelas: matelas.id,
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
  