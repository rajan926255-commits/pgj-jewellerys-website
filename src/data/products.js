export const collections = [
  { id: 'bridal', name: 'Bridal Collection', description: 'Timeless elegance for your special day', image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=800' },
  { id: 'high-jewellery', name: 'High Jewellery', description: 'Exclusive masterpieces crafted to perfection', image: 'https://images.unsplash.com/photo-1599643478524-fb66f7ca165b?auto=format&fit=crop&q=80&w=800' },
  { id: 'necklaces', name: 'Diamond Necklaces', description: 'Brilliance that captures every eye', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800' },
  { id: 'rings', name: 'Gold & Diamond Rings', description: 'A promise of forever in every cut', image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800' },
];

export const products = [
  {
    id: 1,
    name: 'The Royal Kundan Choker',
    collection: 'bridal',
    price: '₹ 8,50,000',
    description: 'An exquisite 22k gold choker adorned with uncut diamonds and cascading pearls. A true masterpiece for the modern bride.',
    specifications: [
      { label: 'Gold Purity', value: '22 Karat' },
      { label: 'Diamond Type', value: 'Polki / Uncut Diamonds' },
      { label: 'Weight', value: '145g' },
      { label: 'Design', value: 'Heritage Kundan' }
    ],
    images: [
      'https://images.unsplash.com/photo-1599643478524-fb66f7ca165b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 2,
    name: 'Eternal Diamond Solitaire Ring',
    collection: 'rings',
    price: '₹ 2,15,000',
    description: 'A brilliant-cut 1.5 carat diamond set in an elegant 18k white gold band. A timeless symbol of love.',
    specifications: [
      { label: 'Gold Purity', value: '18 Karat White Gold' },
      { label: 'Diamond Clarity', value: 'VVS1' },
      { label: 'Diamond Color', value: 'E' },
      { label: 'Carat Weight', value: '1.50 ct' }
    ],
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a8efd3dc747?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 3,
    name: 'Heritage Temple Bangles',
    collection: 'bridal',
    price: '₹ 3,40,000',
    description: 'Intricately carved 22k gold bangles inspired by ancient temple architecture, featuring ruby accents.',
    specifications: [
      { label: 'Gold Purity', value: '22 Karat' },
      { label: 'Gemstone', value: 'Natural Rubies' },
      { label: 'Weight', value: '85g per pair' },
      { label: 'Style', value: 'Antique Nakshi Work' }
    ],
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 4,
    name: 'Sapphire & Diamond Halo Pendant',
    collection: 'necklaces',
    price: '₹ 1,85,000',
    description: 'A deep blue Ceylon sapphire surrounded by a halo of brilliant-cut diamonds, suspended from a delicate platinum chain.',
    specifications: [
      { label: 'Metal', value: 'Platinum 950' },
      { label: 'Center Stone', value: 'Ceylon Sapphire (2.0 ct)' },
      { label: 'Diamond Weight', value: '0.45 ct' },
      { label: 'Chain Length', value: '18 inches' }
    ],
    images: [
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1515562141207-7a8efd3dc747?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 5,
    name: 'The Imperial Emerald Set',
    collection: 'high-jewellery',
    price: '₹ 12,00,000',
    description: 'A majestic high jewellery set featuring Zambian emeralds and finest quality diamonds, crafted for royalty.',
    specifications: [
      { label: 'Gold Purity', value: '18 Karat' },
      { label: 'Gemstones', value: 'Zambian Emeralds' },
      { label: 'Diamond Weight', value: '15.0 ct total' },
      { label: 'Includes', value: 'Necklace, Earrings, Ring' }
    ],
    images: [
      'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643478524-fb66f7ca165b?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 6,
    name: 'Modern Minimalist Gold Cuff',
    collection: 'collections',
    price: '₹ 95,000',
    description: 'A sleek and contemporary 18k gold cuff bracelet, perfect for everyday elegance or stacking.',
    specifications: [
      { label: 'Gold Purity', value: '18 Karat Yellow Gold' },
      { label: 'Finish', value: 'High Polish' },
      { label: 'Weight', value: '25g' },
      { label: 'Style', value: 'Contemporary Minimalist' }
    ],
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800'
    ]
  }
];
