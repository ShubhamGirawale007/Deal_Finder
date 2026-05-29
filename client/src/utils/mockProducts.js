export const fallbackProducts = [
  {
    _id: 'demo-s24-amazon',
    title: 'Samsung Galaxy S24 Ultra 256GB',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    category: 'Mobiles',
    brand: 'Samsung',
    price: 109999,
    rating: 4.8,
    store: 'Amazon',
    description:
      'Flagship Android phone with Galaxy AI, a 200MP camera, S Pen, titanium frame, and all-day battery life.',
    discount: 17,
    productLink: 'https://www.amazon.in/',
    groupKey: 'samsung-galaxy-s24-ultra',
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '200MP quad camera',
      Storage: '256GB'
    },
    coupons: ['Bank offer up to Rs. 8,000', 'No-cost EMI available'],
    isTrending: true
  },
  {
    _id: 'demo-s24-flipkart',
    title: 'Samsung Galaxy S24 Ultra 256GB',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    category: 'Mobiles',
    brand: 'Samsung',
    price: 112499,
    rating: 4.7,
    store: 'Flipkart',
    description: 'Premium Samsung flagship with AI editing tools and a vivid QHD display.',
    discount: 15,
    productLink: 'https://www.flipkart.com/',
    groupKey: 'samsung-galaxy-s24-ultra',
    specifications: {
      Display: '6.8-inch QHD AMOLED',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '200MP quad camera',
      Warranty: '1 year'
    },
    coupons: ['Exchange bonus up to Rs. 5,000']
  },
  {
    _id: 'demo-macbook-amazon',
    title: 'Apple MacBook Air M3 13-inch',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Laptops',
    brand: 'Apple',
    price: 94990,
    rating: 4.7,
    store: 'Amazon',
    description:
      'M3 MacBook Air with fast everyday performance, portable build, and a bright Liquid Retina screen.',
    discount: 14,
    productLink: 'https://www.amazon.in/',
    groupKey: 'macbook-air-m3',
    specifications: {
      Chip: 'Apple M3',
      Memory: '8GB unified memory',
      Storage: '256GB SSD',
      Display: '13.6-inch Liquid Retina'
    },
    coupons: ['Rs. 5,000 instant bank discount', 'No-cost EMI'],
    isTrending: true
  },
  {
    _id: 'demo-macbook-apple',
    title: 'Apple MacBook Air M3 13-inch',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Laptops',
    brand: 'Apple',
    price: 104900,
    rating: 4.9,
    store: 'Apple Store',
    description: 'Thin and silent laptop with the Apple M3 chip and excellent battery life.',
    discount: 5,
    productLink: 'https://www.apple.com/in/store',
    groupKey: 'macbook-air-m3',
    specifications: {
      Chip: 'Apple M3',
      Storage: '256GB SSD',
      Battery: 'Up to 18 hours',
      Weight: '1.24kg'
    },
    coupons: ['Education pricing eligible']
  },
  {
    _id: 'demo-sony-amazon',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Headphones',
    brand: 'Sony',
    price: 26990,
    rating: 4.8,
    store: 'Amazon',
    description:
      'Premium noise-cancelling wireless headphones with clear calls, long battery life, and comfortable fit.',
    discount: 23,
    productLink: 'https://www.amazon.in/',
    groupKey: 'sony-wh-1000xm5',
    specifications: {
      Type: 'Over-ear',
      Battery: 'Up to 30 hours',
      Features: 'ANC, multipoint pairing',
      Charging: 'USB-C quick charge'
    },
    coupons: ['Extra Rs. 1,500 coupon', 'Prime delivery'],
    isTrending: true
  },
  {
    _id: 'demo-sony-reliance',
    title: 'Sony WH-1000XM5 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Headphones',
    brand: 'Sony',
    price: 27990,
    rating: 4.6,
    store: 'Reliance Digital',
    description: 'Sony flagship headphones with excellent ANC, rich bass, and retail support.',
    discount: 20,
    productLink: 'https://www.reliancedigital.in/',
    groupKey: 'sony-wh-1000xm5',
    specifications: {
      Type: 'Bluetooth headphones',
      Battery: '30 hours',
      Features: 'ANC, ambient mode',
      Support: 'Store support'
    },
    coupons: ['Instant cashback', 'Store pickup']
  },
  {
    _id: 'demo-nike-myntra',
    title: 'Nike Pegasus 41 Running Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    brand: 'Nike',
    price: 6599,
    rating: 4.4,
    store: 'Myntra',
    description:
      'Popular running shoes with flexible cushioning, lightweight materials, and seasonal fashion discounts.',
    discount: 28,
    productLink: 'https://www.myntra.com/',
    groupKey: 'nike-pegasus-41',
    specifications: {
      Type: 'Running shoes',
      Upper: 'Mesh',
      Sole: 'Rubber',
      Fit: 'Regular'
    },
    coupons: ['Extra 10% app coupon', 'Bank offer'],
    isTrending: true
  },
  {
    _id: 'demo-nike-ajio',
    title: 'Nike Pegasus 41 Running Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    brand: 'Nike',
    price: 6999,
    rating: 4.3,
    store: 'AJIO',
    description: 'Comfortable running sneaker with responsive ride and easy returns on select sizes.',
    discount: 24,
    productLink: 'https://www.ajio.com/',
    groupKey: 'nike-pegasus-41',
    specifications: {
      Type: 'Sneakers',
      Upper: 'Textile',
      Sole: 'Rubber',
      Return: 'Easy returns'
    },
    coupons: ['Fashion sale coupon', 'Wallet cashback']
  },
  {
    _id: 'demo-boat-amazon',
    title: 'boAt Lunar Pro LTE Smartwatch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Wearables',
    brand: 'boAt',
    price: 2499,
    rating: 4.2,
    store: 'Amazon',
    description:
      'Affordable smartwatch with AMOLED display, calling support, fitness tracking, and long battery backup.',
    discount: 62,
    productLink: 'https://www.amazon.in/',
    groupKey: 'boat-lunar-pro',
    specifications: {
      Display: '1.39-inch AMOLED',
      Battery: 'Up to 7 days',
      Features: 'Bluetooth calling',
      Water: 'IP68'
    },
    coupons: ['Lightning deal', 'Rs. 200 coupon'],
    isTrending: true
  },
  {
    _id: 'demo-lg-reliance',
    title: 'LG 55-inch 4K Ultra HD Smart TV',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    brand: 'LG',
    price: 43990,
    rating: 4.4,
    store: 'Reliance Digital',
    description:
      'Value 4K smart TV bundle with app support, wall mount options, and launch-period retail offers.',
    discount: 37,
    productLink: 'https://www.reliancedigital.in/',
    groupKey: 'lg-55-4k-tv',
    specifications: {
      Display: '55-inch UHD',
      Panel: 'LED',
      Audio: 'AI Sound',
      Smart: 'webOS'
    },
    coupons: ['Free wall mount', 'Instant cashback'],
    isTrending: true
  }
];

export const buildFallbackHistory = (product) => {
  const today = new Date();

  return Array.from({ length: 12 }, (_, index) => {
    const weeksAgo = 11 - index;
    const date = new Date(today);
    date.setDate(today.getDate() - weeksAgo * 7);

    return {
      _id: `${product._id}-history-${index}`,
      date: date.toISOString(),
      price: Math.round((product.price * (1 + weeksAgo * 0.011) + (index % 3) * 220) / 10) * 10
    };
  });
};

export const fallbackMeta = {
  brands: [...new Set(fallbackProducts.map((product) => product.brand))].sort(),
  categories: [...new Set(fallbackProducts.map((product) => product.category))].sort(),
  stores: [...new Set(fallbackProducts.map((product) => product.store))].sort()
};
