/**
 * GREEN HAVEN — Botanical Catalog (24 Curated Plants) & Card Renderer
 */

window.GREEN_HAVEN_PRODUCTS = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    botanicalName: 'Monstera deliciosa',
    price: 1299,
    rating: 4.9,
    popularity: 99,
    environment: 'indoor',
    subcollection: 'statement',
    categories: ['Indoor Plants', 'Air Purifying Plants', 'Rare Plants'],
    badge: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1612189209836-a506ffba6ff4?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1612189209836-a506ffba6ff4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Iconic split-leaf tropical statement plant for bright living spaces.',
    description: 'Celebrated for its sculptural fenestrated foliage, Monstera Deliciosa brings lush architectural height to reading corners and sunlit studios.',
    specs: {
      sunlight: 'Bright Indirect Light',
      watering: 'Every 7-10 days',
      soil: 'Chunky Aroid Cocopeat Mix',
      difficulty: 'Easy',
      size: '55 - 70 cm (with 8" pot)'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant',
    botanicalName: 'Dracaena trifasciata',
    price: 449,
    rating: 4.9,
    popularity: 97,
    environment: 'indoor',
    subcollection: 'low-maintenance',
    categories: ['Indoor Plants', 'Air Purifying Plants', 'Succulents'],
    badge: 'Night Air Purifier',
    image: 'https://images.unsplash.com/photo-1599719840151-53fc447e7143?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1599719840151-53fc447e7143?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Architectural sword-like foliage that thrives even in low light.',
    description: 'A resilient bedroom favorite known for releasing oxygen at night and thriving on minimal attention.',
    specs: {
      sunlight: 'Low to Bright Indirect',
      watering: 'Every 12-16 days',
      soil: 'Well-Draining Sandy Loam',
      difficulty: 'Very Easy',
      size: '35 - 45 cm (with 6" pot)'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'money-plant',
    name: 'Money Plant',
    botanicalName: 'Epipremnum aureum',
    price: 299,
    rating: 4.8,
    popularity: 95,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Hanging Plants', 'Air Purifying Plants'],
    badge: 'Beginner Favorite',
    image: 'https://images.unsplash.com/photo-1613737693063-a3c03b374aaf?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613737693063-a3c03b374aaf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1749569198407-6872d92d8360?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Graceful cascading heart-shaped leaves for shelves and hangers.',
    description: 'Fast-growing evergreen vines that trail effortlessly from bookshelves or woven hanging baskets.',
    specs: {
      sunlight: 'Low to Medium Indirect',
      watering: 'Every 5-7 days',
      soil: 'Light Cocopeat & Compost',
      difficulty: 'Very Easy',
      size: '30 - 45 cm trailing'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    botanicalName: 'Spathiphyllum wallisii',
    price: 549,
    rating: 4.8,
    popularity: 94,
    environment: 'indoor',
    subcollection: 'air-purifying',
    categories: ['Indoor Plants', 'Flowering Plants', 'Air Purifying Plants'],
    badge: 'Indoor Bloomer',
    image: 'https://images.unsplash.com/photo-1527195694714-9b939fac3432?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527195694714-9b939fac3432?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1641816482139-c04a5fe29b90?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Glossy dark foliage crowned with serene cream-white spathes.',
    description: 'Beloved for tranquil interiors, Peace Lily signals clearly when thirsty and removes common indoor pollutants.',
    specs: {
      sunlight: 'Filtered Indirect Light',
      watering: 'Every 4-6 days',
      soil: 'Moist Humus-Rich Mix',
      difficulty: 'Easy',
      size: '40 - 50 cm (with 6" pot)'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'areca-palm',
    name: 'Areca Palm',
    botanicalName: 'Dypsis lutescens',
    price: 899,
    rating: 4.7,
    popularity: 91,
    environment: 'indoor',
    subcollection: 'air-purifying',
    categories: ['Indoor Plants', 'Air Purifying Plants'],
    badge: 'Natural Humidifier',
    image: 'https://images.unsplash.com/photo-1769872826966-6fa78822fb97?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1769872826966-6fa78822fb97?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1641816482139-c04a5fe29b90?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Feathery arching fronds that soften corners and refresh dry rooms.',
    description: 'An airy, pet-friendly palm that adds tropical calm to bright living rooms and sunlit entryways.',
    specs: {
      sunlight: 'Bright Filtered Light',
      watering: 'Every 4-5 days',
      soil: 'Loamy Well-Drained Mix',
      difficulty: 'Moderate',
      size: '75 - 95 cm (with 10" pot)'
    },
    featured: false,
    bestseller: true
  },
  {
    id: 'zz-plant',
    name: 'ZZ Plant',
    botanicalName: 'Zamioculcas zamiifolia',
    price: 699,
    rating: 4.9,
    popularity: 93,
    environment: 'indoor',
    subcollection: 'low-maintenance',
    categories: ['Indoor Plants', 'Air Purifying Plants'],
    badge: 'Low Light Hero',
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Waxy emerald leaflets on sculptural stems that store moisture.',
    description: 'Virtually indestructible and effortlessly glossy, ideal for shaded studies, offices, and frequent travelers.',
    specs: {
      sunlight: 'Low to Medium Indirect',
      watering: 'Every 14-18 days',
      soil: 'Porous Succulent-Aroid Mix',
      difficulty: 'Very Easy',
      size: '35 - 45 cm (with 6" pot)'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'rubber-plant',
    name: 'Rubber Plant Burgundy',
    botanicalName: 'Ficus elastica',
    price: 799,
    rating: 4.8,
    popularity: 88,
    environment: 'indoor',
    subcollection: 'statement',
    categories: ['Indoor Plants', 'Air Purifying Plants'],
    badge: 'Designer Pick',
    image: 'https://images.unsplash.com/photo-1522386936864-c81ca9c02464?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522386936864-c81ca9c02464?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1609728982974-019157d224ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Thick leathery leaves with rich bronze-green undertones.',
    description: 'A bold indoor tree with broad waxy foliage that pairs effortlessly with neutral linen and terracotta pots.',
    specs: {
      sunlight: 'Bright Indirect Light',
      watering: 'Every 7-9 days',
      soil: 'Aerated Potting Soil',
      difficulty: 'Easy',
      size: '50 - 65 cm (with 8" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'spider-plant',
    name: 'Spider Plant',
    botanicalName: 'Chlorophytum comosum',
    price: 329,
    rating: 4.7,
    popularity: 86,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Hanging Plants', 'Air Purifying Plants'],
    badge: 'Pet Friendly',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1613737693063-a3c03b374aaf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Arching variegated ribbons with cheerful cascading plantlets.',
    description: 'Safe for pets and playful on floating shelves, the Spider Plant adapts gracefully to apartments.',
    specs: {
      sunlight: 'Medium to Bright Indirect',
      watering: 'Every 5-7 days',
      soil: 'Well-Draining Loam',
      difficulty: 'Very Easy',
      size: '25 - 35 cm (with 5" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'aloe-vera',
    name: 'Aloe Vera',
    botanicalName: 'Aloe barbadensis miller',
    price: 279,
    rating: 4.8,
    popularity: 92,
    environment: 'indoor',
    subcollection: 'low-maintenance',
    categories: ['Indoor Plants', 'Succulents', 'Medicinal Plants'],
    badge: 'Medicinal Classic',
    image: 'https://images.unsplash.com/photo-1570295835271-04c05b4ed943?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1570295835271-04c05b4ed943?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Sun-loving medicinal succulent prized for its soothing botanical gel.',
    description: 'Grown organically without harsh sprays, ready for bright kitchen windowsills and sunlit balconies.',
    specs: {
      sunlight: 'Bright Direct / Sill Light',
      watering: 'Every 12-14 days',
      soil: 'Gritty Cactus & Succulent Mix',
      difficulty: 'Very Easy',
      size: '25 - 32 cm (with 5" pot)'
    },
    featured: false,
    bestseller: true
  },
  {
    id: 'jade-plant',
    name: 'Jade Plant',
    botanicalName: 'Crassula ovata',
    price: 349,
    rating: 4.8,
    popularity: 89,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Succulents'],
    badge: 'Good Fortune',
    image: 'https://images.unsplash.com/photo-1624202926839-9d2a895ae6ce?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1624202926839-9d2a895ae6ce?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Compact woody-stemmed succulent with plump emerald leaves.',
    description: 'Resembling a miniature bonsai tree over time, Jade thrives on sunny work desks with infrequent watering.',
    specs: {
      sunlight: 'Bright Light / Morning Sun',
      watering: 'Every 10-14 days',
      soil: 'Perlite-Rich Succulent Mix',
      difficulty: 'Easy',
      size: '20 - 28 cm (with 5" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig',
    botanicalName: 'Ficus lyrata',
    price: 1499,
    rating: 4.9,
    popularity: 90,
    environment: 'indoor',
    subcollection: 'statement',
    categories: ['Indoor Plants', 'Rare Plants'],
    badge: 'Architectural Tree',
    image: 'https://images.unsplash.com/photo-1609728982974-019157d224ed?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1609728982974-019157d224ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522386936864-c81ca9c02464?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617209299414-dbf3acba816a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Dramatic violin-shaped leaves for bright minimalist interiors.',
    description: 'Nursery-acclimatized Ficus lyrata featuring strong stems and rich veined foliage for sunlit rooms.',
    specs: {
      sunlight: 'Bright Filtered Sunlight',
      watering: 'Every 7-10 days',
      soil: 'Fast-Draining Ficus Mix',
      difficulty: 'Moderate',
      size: '80 - 100 cm (with 10" pot)'
    },
    featured: true,
    bestseller: false
  },
  {
    id: 'boston-fern',
    name: 'Boston Fern',
    botanicalName: 'Nephrolepis exaltata',
    price: 499,
    rating: 4.6,
    popularity: 82,
    environment: 'indoor',
    subcollection: 'air-purifying',
    categories: ['Indoor Plants', 'Hanging Plants', 'Air Purifying Plants'],
    badge: 'Lush Cascade',
    image: 'https://images.unsplash.com/photo-1526646855395-20db6c4c04db?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526646855395-20db6c4c04db?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1775681150283-04970adf1b98?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Soft ruffled fronds that thrive in humid verandas and bathrooms.',
    description: 'Creates a serene woodland softness when suspended near bright, shaded windows.',
    specs: {
      sunlight: 'Dappled / Indirect Light',
      watering: 'Every 3-4 days',
      soil: 'Peat-Free Coco Coir Blend',
      difficulty: 'Moderate',
      size: '35 - 45 cm spread'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'golden-pothos',
    name: 'Marble Queen Pothos',
    botanicalName: 'Epipremnum aureum Marble',
    price: 399,
    rating: 4.8,
    popularity: 87,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Hanging Plants', 'Rare Plants'],
    badge: 'Variegated',
    image: 'https://images.unsplash.com/photo-1749569198407-6872d92d8360?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1749569198407-6872d92d8360?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1613737693063-a3c03b374aaf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Cream-splashed trailing foliage bringing lightness to timber shelves.',
    description: 'Each leaf bears unique ivory marbling, giving minimalist spaces organic texture without fuss.',
    specs: {
      sunlight: 'Bright Indirect Light',
      watering: 'Every 6-8 days',
      soil: 'Well-Aerated Coir Mix',
      difficulty: 'Easy',
      size: '30 - 40 cm trailing'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'anthurium',
    name: 'Crimson Anthurium',
    botanicalName: 'Anthurium andraeanum',
    price: 749,
    rating: 4.7,
    popularity: 84,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Flowering Plants', 'Rare Plants'],
    badge: 'Long-Lasting Blooms',
    image: 'https://images.unsplash.com/photo-1524222928538-afb4409a0d70?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524222928538-afb4409a0d70?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1527195694714-9b939fac3432?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1776151243215-85b7aa0f6d47?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Velvety heart-shaped blooms perched above deep emerald foliage.',
    description: 'Blooms continuously for months indoors, adding refined color to dining consoles and coffee tables.',
    specs: {
      sunlight: 'Bright Filtered Light',
      watering: 'Every 5-7 days',
      soil: 'Orchid Bark & Cocopeat',
      difficulty: 'Moderate',
      size: '38 - 48 cm (with 6" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'lucky-bamboo',
    name: 'Lucky Bamboo',
    botanicalName: 'Dracaena sanderiana',
    price: 399,
    rating: 4.7,
    popularity: 85,
    environment: 'indoor',
    subcollection: 'low-maintenance',
    categories: ['Indoor Plants', 'Medicinal Plants'],
    badge: 'Desk Companion',
    image: 'https://images.unsplash.com/photo-1715766911505-1df0fd8e7fb1?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1715766911505-1df0fd8e7fb1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1599719840151-53fc447e7143?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Tiered green canes bringing quiet Zen balance to work desks.',
    description: 'Effortless in filtered water or moist pebbles, ideal for calm study corners and thoughtful gifting.',
    specs: {
      sunlight: 'Soft Indirect Light',
      watering: 'Refresh water weekly',
      soil: 'Hydro Pebbles or Light Soil',
      difficulty: 'Very Easy',
      size: '25 - 35 cm (ceramic bowl)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'syngonium',
    name: 'Syngonium Arrowhead',
    botanicalName: 'Syngonium podophyllum',
    price: 319,
    rating: 4.7,
    popularity: 80,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Hanging Plants'],
    badge: 'Compact Foliage',
    image: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1786623332247-04f5773480ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1641816482139-c04a5fe29b90?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Silver-veined arrow leaves that stay compact on bedside tables.',
    description: 'Adaptable and lush, transitioning softly from bushy table plant to gentle climber with age.',
    specs: {
      sunlight: 'Low to Medium Indirect',
      watering: 'Every 5-7 days',
      soil: 'Moist Aerated Compost',
      difficulty: 'Easy',
      size: '25 - 32 cm (with 5" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'calathea',
    name: 'Calathea Orbifolia',
    botanicalName: 'Goeppertia orbifolia',
    price: 849,
    rating: 4.8,
    popularity: 83,
    environment: 'indoor',
    subcollection: 'statement',
    categories: ['Indoor Plants', 'Rare Plants'],
    badge: 'Prayer Plant',
    image: 'https://images.unsplash.com/photo-1786623332247-04f5773480ed?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1786623332247-04f5773480ed?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1790166624450-0fc4c382d18b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1775681150283-04970adf1b98?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Broad silvery-striped round leaves that fold gently at dusk.',
    description: 'A prized collector foliage specimen whose leaves rise softly each evening in a living rhythm.',
    specs: {
      sunlight: 'Shaded Indirect Light',
      watering: 'Every 4-5 days (filtered water)',
      soil: 'Rich Peat-Free Coir Mix',
      difficulty: 'Moderate',
      size: '40 - 52 cm (with 7" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'philodendron',
    name: 'Heartleaf Philodendron',
    botanicalName: 'Philodendron hederaceum',
    price: 429,
    rating: 4.8,
    popularity: 86,
    environment: 'indoor',
    subcollection: 'apartment',
    categories: ['Indoor Plants', 'Hanging Plants', 'Air Purifying Plants'],
    badge: 'Velvet Vine',
    image: 'https://images.unsplash.com/photo-1790166624450-0fc4c382d18b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1790166624450-0fc4c382d18b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1613737693063-a3c03b374aaf?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487700160041-babef9c3cb55?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Satin-textured heart leaves draping elegantly from high mantels.',
    description: 'Forgiving and fast to establish, perfect for framing doorways, bookshelves, and quiet workspaces.',
    specs: {
      sunlight: 'Low to Bright Indirect',
      watering: 'Every 6-8 days',
      soil: 'Chunky Forest Compost',
      difficulty: 'Very Easy',
      size: '35 - 50 cm trailing'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'rose-plant',
    name: 'Heritage Garden Rose',
    botanicalName: 'Rosa hybrida',
    price: 399,
    rating: 4.8,
    popularity: 91,
    environment: 'outdoor',
    subcollection: 'flowering',
    categories: ['Outdoor Plants', 'Flowering Plants'],
    badge: 'Fragrant Bloom',
    image: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1776151243215-85b7aa0f6d47?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1641816482139-c04a5fe29b90?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Velvety multi-petal blooms bred for sunny Indian terraces.',
    description: 'Grafted healthy rose shrub producing repeat flushes of classic fragrant blossoms in full sun.',
    specs: {
      sunlight: '6+ Hours Direct Sun',
      watering: 'Every 2-3 days',
      soil: 'Rich Loamy Garden Soil',
      difficulty: 'Moderate',
      size: '45 - 60 cm (with 8" pot)'
    },
    featured: true,
    bestseller: true
  },
  {
    id: 'hibiscus',
    name: 'Tropical Hibiscus',
    botanicalName: 'Hibiscus rosa-sinensis',
    price: 349,
    rating: 4.7,
    popularity: 85,
    environment: 'outdoor',
    subcollection: 'shrubs',
    categories: ['Outdoor Plants', 'Flowering Plants', 'Medicinal Plants'],
    badge: 'Pollinator Magnet',
    image: 'https://images.unsplash.com/photo-1546471180-335a013cb87b?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1546471180-335a013cb87b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1774525435392-f0d8093f73b4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1785235693545-0a951081333a?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Large radiant blossoms on hardy evergreen patio shrubs.',
    description: 'Thrives effortlessly in warm sunlight, attracting butterflies and brightening verandas year-round.',
    specs: {
      sunlight: 'Full Sun',
      watering: 'Every 2-3 days',
      soil: 'Fertile Organic Compost Mix',
      difficulty: 'Easy',
      size: '50 - 65 cm (with 8" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'bougainvillea',
    name: 'Magenta Bougainvillea',
    botanicalName: 'Bougainvillea spectabilis',
    price: 459,
    rating: 4.9,
    popularity: 89,
    environment: 'outdoor',
    subcollection: 'climbers',
    categories: ['Outdoor Plants', 'Flowering Plants'],
    badge: 'Sun Lover',
    image: 'https://images.unsplash.com/photo-1644123670624-e758258bf299?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1644123670624-e758258bf299?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1786285742035-491c41bed962?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1776151243215-85b7aa0f6d47?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Drought-tolerant cascading climber bursting with paper-thin bracts.',
    description: 'Ideal for balcony railings, pergolas, and sunny garden walls—blooms abundantly with minimal water.',
    specs: {
      sunlight: 'Full Direct Sun',
      watering: 'Every 4-6 days',
      soil: 'Well-Drained Sandy Soil',
      difficulty: 'Easy',
      size: '55 - 75 cm (trained)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'marigold',
    name: 'Golden Marigold',
    botanicalName: 'Tagetes erecta',
    price: 199,
    rating: 4.6,
    popularity: 81,
    environment: 'outdoor',
    subcollection: 'seasonal',
    categories: ['Outdoor Plants', 'Flowering Plants'],
    badge: 'Seasonal Cheer',
    image: 'https://images.unsplash.com/photo-1767711049814-97987080cda6?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1767711049814-97987080cda6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1767711041520-c4b82d0d6756?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1776151243215-85b7aa0f6d47?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Vibrant saffron blooms that naturally deter common garden pests.',
    description: 'Essential companion bloom for kitchen gardens and sunny window boxes with cheerful double petals.',
    specs: {
      sunlight: 'Full Sun',
      watering: 'Every 2-3 days',
      soil: 'Light Garden Loam',
      difficulty: 'Very Easy',
      size: '25 - 35 cm (with 5" pot)'
    },
    featured: false,
    bestseller: false
  },
  {
    id: 'lavender',
    name: 'English Lavender',
    botanicalName: 'Lavandula angustifolia',
    price: 599,
    rating: 4.8,
    popularity: 88,
    environment: 'outdoor',
    subcollection: 'seasonal',
    categories: ['Outdoor Plants', 'Flowering Plants', 'Medicinal Plants'],
    badge: 'Aromatic Herb',
    image: 'https://images.unsplash.com/photo-1494516192674-b82b5f1e61dc?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1494516192674-b82b5f1e61dc?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1776151243215-85b7aa0f6d47?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Calming aromatic foliage and violet spikes for breezy terraces.',
    description: 'Brings timeless Mediterranean fragrance to sunlit patios and herbal tea gardens.',
    specs: {
      sunlight: '6+ Hours Bright Sun',
      watering: 'Every 5-7 days',
      soil: 'Gritty Alkaline Well-Drained',
      difficulty: 'Moderate',
      size: '30 - 40 cm (with 6" pot)'
    },
    featured: true,
    bestseller: false
  },
  {
    id: 'cactus-collection',
    name: 'Desert Cactus Trio',
    botanicalName: 'Echinocactus & Mammillaria',
    price: 649,
    rating: 4.8,
    popularity: 84,
    environment: 'outdoor',
    subcollection: 'shrubs',
    categories: ['Outdoor Plants', 'Succulents', 'Rare Plants'],
    badge: 'Set of 3',
    image: 'https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551893665-f843f600794e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1446071103084-c257b5f70672?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1624202926839-9d2a895ae6ce?auto=format&fit=crop&w=900&q=80'
    ],
    shortDesc: 'Curated trio of architectural desert cacti in terracotta planters.',
    description: 'Three distinct geometric specimens tailored for sunny balcony ledges and modern study shelves.',
    specs: {
      sunlight: 'Bright Direct Light',
      watering: 'Every 14-21 days',
      soil: 'Pumice & Coarse Sand Mix',
      difficulty: 'Very Easy',
      size: '15 - 22 cm each (3 pots)'
    },
    featured: false,
    bestseller: false
  }
];

window.GreenHavenData = {
  formatINR(amount) {
    return '\u20B9' + Number(amount).toLocaleString('en-IN');
  },

  getById(id) {
    return window.GREEN_HAVEN_PRODUCTS.find((p) => p.id === id) || window.GREEN_HAVEN_PRODUCTS[0];
  },

  renderProductCard(product) {
    const isWishlisted = window.GreenHavenWishlist ? window.GreenHavenWishlist.has(product.id) : false;
    return `
      <article class="product-card" data-reveal>
        <div class="product-thumb">
          <a href="product.html?id=${product.id}">
            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/placeholder-plant.svg';" />
          </a>
          <span class="product-tag">${product.badge}</span>
          <div class="product-float-actions">
            <button type="button" class="circle-action js-wishlist-toggle ${isWishlisted ? 'is-wishlisted' : ''}" data-id="${product.id}" aria-label="Save ${product.name} to wishlist" title="Wishlist">
              &#9829;
            </button>
            <button type="button" class="circle-action js-quick-view" data-id="${product.id}" aria-label="Quick view ${product.name}" title="Quick View">
              &#128065;
            </button>
          </div>
        </div>
        <div class="product-body">
          <div class="product-meta-top">
            <span>${product.categories[0]}</span>
            <span class="product-rating">&#9733; ${product.rating.toFixed(1)}</span>
          </div>
          <h3 class="product-title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
          <p class="product-short">${product.shortDesc}</p>
          <div class="product-bottom">
            <span class="product-price">${this.formatINR(product.price)}</span>
            <button type="button" class="btn btn-soft btn-sm js-add-cart" data-id="${product.id}">
              Add to Bag
            </button>
          </div>
        </div>
      </article>
    `;
  }
};
