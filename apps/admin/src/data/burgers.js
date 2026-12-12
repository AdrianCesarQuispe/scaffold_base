// Catálogo oficial de Hamburger Rapid.
// Este archivo se mantiene idéntico en apps/ecommerce, apps/pwa y apps/admin
// (y server/src/catalog.js) porque cada app se compila de forma aislada en el Dockerfile.

export const LEVELS = {
  1: { label: 'Clásica', tone: 'classic' },
  2: { label: 'Gourmet', tone: 'gourmet' },
  3: { label: 'Especial', tone: 'special' },
  4: { label: 'Premium', tone: 'premium' },
  5: { label: 'Signature', tone: 'signature' }
};

const img = (id) => `https://images.unsplash.com/photo-${id}?w=800&auto=format&fit=crop&q=80`;

export const BURGERS = [
  {
    id: 1,
    slug: 'rey-de-las-burgers',
    name: 'Rey de las Burgers',
    category: 'Especiales',
    price: 16.9,
    level: 5,
    kcal: 1180,
    prepMin: 14,
    image: img('1568901346375-23c9450c58cd'),
    tagline: 'La corona de la casa.',
    description:
      'Triple medallón Angus a la parrilla, cheddar añejo fundido, panceta crocante, cebolla caramelizada al bourbon y salsa de la casa en pan brioche dorado.',
    ingredients: ['Pan brioche', '3 × Angus 120 g', 'Cheddar añejo', 'Panceta', 'Cebolla al bourbon', 'Salsa Rapid']
  },
  {
    id: 2,
    slug: 'burger-real-clasica',
    name: 'Burger Real Clásica',
    category: 'Especiales',
    price: 10.5,
    level: 3,
    kcal: 720,
    prepMin: 9,
    image: img('1586190848861-99aa4a171e90'),
    tagline: 'La receta original, perfeccionada.',
    description:
      'Medallón de res 150 g sellado al carbón, queso americano, lechuga romana, tomate maduro, pepinillos y aderezo real.',
    ingredients: ['Pan de papa', 'Res 150 g', 'Queso americano', 'Lechuga', 'Tomate', 'Pepinillos', 'Aderezo real']
  },
  {
    id: 3,
    slug: 'burger-real-doble',
    name: 'Burger Real Doble',
    category: 'Especiales',
    price: 13.9,
    level: 4,
    kcal: 980,
    prepMin: 11,
    image: img('1550547660-d9450f859349'),
    tagline: 'El doble de todo lo que amas.',
    description:
      'Dos medallones de res 150 g, doble queso americano, cebolla morada, pepinillos y aderezo real en pan brioche tostado.',
    ingredients: ['Pan brioche', '2 × Res 150 g', 'Doble queso', 'Cebolla morada', 'Pepinillos', 'Aderezo real']
  },
  {
    id: 4,
    slug: 'burger-doble-especial',
    name: 'Burger Doble Especial',
    category: 'Especiales',
    price: 14.9,
    level: 4,
    kcal: 1040,
    prepMin: 12,
    image: img('1553979459-d2229ba7433b'),
    tagline: 'Doble carne, salsa secreta.',
    description:
      'Doble smash con costra caramelizada, queso suizo y cheddar, champiñones salteados, aros de cebolla y salsa secreta especial.',
    ingredients: ['Pan brioche', '2 × Smash 120 g', 'Suizo', 'Cheddar', 'Champiñones', 'Aros de cebolla', 'Salsa secreta']
  },
  {
    id: 5,
    slug: 'clasica-de-la-casa',
    name: 'Clásica de la Casa',
    category: 'Clásicas',
    price: 7.9,
    level: 1,
    kcal: 560,
    prepMin: 7,
    image: img('1571091718767-18b5b1457add'),
    tagline: 'Simple, jugosa, imprescindible.',
    description: 'Medallón de res 120 g, lechuga, tomate, cebolla y kétchup casero en pan suave con ajonjolí.',
    ingredients: ['Pan con ajonjolí', 'Res 120 g', 'Lechuga', 'Tomate', 'Cebolla', 'Kétchup casero']
  },
  {
    id: 6,
    slug: 'cheeseburger-rapid',
    name: 'Cheeseburger Rapid',
    category: 'Clásicas',
    price: 8.5,
    level: 1,
    kcal: 640,
    prepMin: 7,
    image: img('1572802419224-296b0aeee0d9'),
    tagline: 'Queso fundido en cada mordida.',
    description: 'Medallón de res 120 g con doble lámina de cheddar, pepinillos, mostaza y kétchup.',
    ingredients: ['Pan suave', 'Res 120 g', 'Doble cheddar', 'Pepinillos', 'Mostaza', 'Kétchup']
  },
  {
    id: 7,
    slug: 'bbq-ahumada',
    name: 'BBQ Ahumada',
    category: 'Clásicas',
    price: 11.5,
    level: 2,
    kcal: 860,
    prepMin: 10,
    image: img('1594212699903-ec8a3eca50f5'),
    tagline: 'Humo de nogal y barbacoa dulce.',
    description: 'Res 150 g ahumada en nogal, salsa barbacoa artesanal, panceta, cheddar y cebolla crocante.',
    ingredients: ['Pan brioche', 'Res 150 g', 'Salsa BBQ', 'Panceta', 'Cheddar', 'Cebolla crocante']
  },
  {
    id: 8,
    slug: 'crispy-chicken',
    name: 'Crispy Chicken',
    category: 'Pollo',
    price: 10.9,
    level: 2,
    kcal: 780,
    prepMin: 10,
    image: img('1625813506062-0aeb1d7a094b'),
    tagline: 'Crujiente por fuera, jugoso por dentro.',
    description: 'Pechuga marinada 24 h y empanizada, coleslaw de manzana, pepinillos y mayonesa de miel y mostaza.',
    ingredients: ['Pan brioche', 'Pechuga crispy', 'Coleslaw', 'Pepinillos', 'Mayo miel-mostaza']
  },
  {
    id: 9,
    slug: 'trufada-gourmet',
    name: 'Trufada Gourmet',
    category: 'Especiales',
    price: 15.9,
    level: 5,
    kcal: 920,
    prepMin: 13,
    image: img('1551782450-a2132b4ba21d'),
    tagline: 'Elegancia en pan brioche.',
    description: 'Angus 180 g, queso brie fundido, rúcula fresca, hongos al tomillo y alioli de trufa negra.',
    ingredients: ['Pan brioche', 'Angus 180 g', 'Brie', 'Rúcula', 'Hongos al tomillo', 'Alioli de trufa']
  },
  {
    id: 10,
    slug: 'veggie-andina',
    name: 'Veggie Andina',
    category: 'Veggie',
    price: 9.9,
    level: 3,
    kcal: 590,
    prepMin: 9,
    image: img('1520072959219-c595dc870360'),
    tagline: 'Vegetal, sabrosa y sin culpa.',
    description: 'Medallón de quinua y frijol negro, palta, tomate, cebolla encurtida y salsa de ají amarillo.',
    ingredients: ['Pan integral', 'Quinua y frijol', 'Palta', 'Tomate', 'Cebolla encurtida', 'Salsa de ají']
  }
];

export const formatPrice = (value) => `$${Number(value).toFixed(2)}`;
