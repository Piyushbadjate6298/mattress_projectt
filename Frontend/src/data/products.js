export const heroSlides = [
  {
    title: 'Somnera Mattresses & Foam',
    subtitle: 'Luxury sleep engineered for Indian homes.',
    cta: 'Shop Mattresses',
    href: '/products',
    image:
      'https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=1800&q=85'
  },
  {
    title: 'Orthopedic Support, Premium Finish',
    subtitle: 'Designed for pressure relief, comfort and everyday durability.',
    cta: 'Explore Orthopedic',
    href: '/products?category=Orthopedic',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85'
  },
  {
    title: 'Grow With Somnera',
    subtitle: 'Franchise, dealer and distributor journeys ready for lead capture.',
    cta: 'Become a Partner',
    href: '/franchise',
    image:
      'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1800&q=85'
  }
];

export const categories = ['Orthopedic', 'Memory Foam', 'Hybrid', 'Luxury Foam'];
export const sizes = ['Single', 'Double', 'Queen', 'King'];

export const featuredProducts = [
  {
    id: 1,
    slug: 'somnera-orthopedic-lux',
    name: 'Somnera Orthopedic Lux',
    category: 'Orthopedic',
    price: 24999,
    basePrice: 24999,
    stock: 18,
    size: 'Queen',
    thickness: '8 inch',
    rating: 4.8,
    reviews: 214,
    badge: 'Best Seller',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Spine alignment', 'High density support foam', 'Breathable knitted fabric'],
    specifications: {
      firmness: 'Medium Firm',
      warranty: '10 Years',
      material: 'Orthopedic HR Foam',
      cover: 'Premium quilted fabric'
    },
    variants: [
      { size: 'Single', thickness: '6 inch', price: 14999, stock: 12 },
      { size: 'Queen', thickness: '8 inch', price: 24999, stock: 18 },
      { size: 'King', thickness: '10 inch', price: 32999, stock: 7 }
    ],
    customerReviews: [
      { name: 'Ritika Sharma', rating: 5, text: 'Excellent back support and premium feel.' },
      { name: 'Amit Verma', rating: 4.5, text: 'Comfortable from the first night.' }
    ]
  },
  {
    id: 2,
    slug: 'somnera-memory-cloud',
    name: 'Somnera Memory Cloud',
    category: 'Memory Foam',
    price: 29999,
    basePrice: 29999,
    stock: 11,
    size: 'King',
    thickness: '10 inch',
    rating: 4.9,
    reviews: 178,
    badge: 'Premium',
    image:
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Adaptive memory foam', 'Motion isolation', 'Cloud-soft comfort layer'],
    specifications: {
      firmness: 'Plush',
      warranty: '12 Years',
      material: 'Gel Memory Foam',
      cover: 'Cooling stretch knit'
    },
    variants: [
      { size: 'Double', thickness: '8 inch', price: 21999, stock: 9 },
      { size: 'Queen', thickness: '10 inch', price: 29999, stock: 11 },
      { size: 'King', thickness: '12 inch', price: 37999, stock: 5 }
    ],
    customerReviews: [
      { name: 'Neha Kapoor', rating: 5, text: 'Soft, cool and very premium.' },
      { name: 'Sahil Mehta', rating: 5, text: 'The motion isolation is genuinely useful.' }
    ]
  },
  {
    id: 3,
    slug: 'somnera-hybrid-elite',
    name: 'Somnera Hybrid Elite',
    category: 'Hybrid',
    price: 34999,
    basePrice: 34999,
    stock: 6,
    size: 'King',
    thickness: '12 inch',
    rating: 4.7,
    reviews: 141,
    badge: 'New Arrival',
    image:
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Pocket spring support', 'Foam comfort top', 'Edge stability'],
    specifications: {
      firmness: 'Balanced',
      warranty: '15 Years',
      material: 'Hybrid Foam + Pocket Spring',
      cover: 'Luxury woven fabric'
    },
    variants: [
      { size: 'Queen', thickness: '10 inch', price: 30999, stock: 8 },
      { size: 'King', thickness: '12 inch', price: 34999, stock: 6 },
      { size: 'King', thickness: '14 inch', price: 42999, stock: 3 }
    ],
    customerReviews: [
      { name: 'Priya Nair', rating: 4.5, text: 'Feels like a hotel mattress.' },
      { name: 'Karan Singh', rating: 5, text: 'Strong support and excellent finish.' }
    ]
  },
  {
    id: 4,
    slug: 'somnera-royal-comfort',
    name: 'Somnera Royal Comfort',
    category: 'Luxury Foam',
    price: 27999,
    basePrice: 27999,
    stock: 20,
    size: 'Queen',
    thickness: '8 inch',
    rating: 4.6,
    reviews: 96,
    badge: 'Luxury',
    image:
      'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Luxury comfort foam', 'Anti-sag construction', 'Soft touch cover'],
    specifications: {
      firmness: 'Medium Soft',
      warranty: '8 Years',
      material: 'Luxury PU Foam',
      cover: 'Soft jacquard fabric'
    },
    variants: [
      { size: 'Single', thickness: '6 inch', price: 12999, stock: 14 },
      { size: 'Queen', thickness: '8 inch', price: 27999, stock: 20 },
      { size: 'King', thickness: '10 inch', price: 33999, stock: 10 }
    ],
    customerReviews: [
      { name: 'Anjali Rao', rating: 4.5, text: 'Beautiful finish and very comfortable.' }
    ]
  }
];

export const testimonials = [
  {
    name: 'Rohit Malhotra',
    city: 'Delhi',
    text: 'Somnera made the bedroom feel premium, and the support is exactly what my back needed.',
    rating: 5
  },
  {
    name: 'Megha Iyer',
    city: 'Bengaluru',
    text: 'The mattress feels luxurious without being too soft. Delivery and guidance were smooth.',
    rating: 5
  },
  {
    name: 'Harsh Patel',
    city: 'Ahmedabad',
    text: 'Great product range for our retail store. The partner enquiry process was simple.',
    rating: 4.5
  }
];

export const factoryImages = [
  'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
  'https://images.unsplash.com/photo-1581092919535-7146ff1a590b?auto=format&fit=crop&w=900&q=80'
];
