const mockProducts = [
  {
    title: 'Samsung Galaxy S24 Ultra 256GB',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    category: 'Mobiles',
    brand: 'Samsung',
    price: 109999,
    rating: 4.8,
    store: 'Amazon',
    description:
      'Flagship Android phone with Galaxy AI, 200MP camera, S Pen, titanium frame, and all-day battery life.',
    discount: 17,
    productLink: 'https://www.amazon.in/',
    groupKey: 'samsung-galaxy-s24-ultra-256gb',
    specifications: {
      Display: '6.8-inch Dynamic AMOLED 2X',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '200MP quad camera',
      Storage: '256GB',
      Battery: '5000mAh'
    },
    coupons: ['Bank offer up to Rs. 8,000', 'No-cost EMI available'],
    isTrending: true
  },
  {
    title: 'Samsung Galaxy S24 Ultra 256GB',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    category: 'Mobiles',
    brand: 'Samsung',
    price: 112499,
    rating: 4.7,
    store: 'Flipkart',
    description:
      'Premium Samsung flagship with top-tier camera hardware, AI editing tools, and a vivid QHD display.',
    discount: 15,
    productLink: 'https://www.flipkart.com/',
    groupKey: 'samsung-galaxy-s24-ultra-256gb',
    specifications: {
      Display: '6.8-inch QHD AMOLED',
      Processor: 'Snapdragon 8 Gen 3',
      Camera: '200MP quad camera',
      Storage: '256GB',
      Warranty: '1 year'
    },
    coupons: ['Exchange bonus up to Rs. 5,000', 'Partner card discount'],
    stockStatus: 'Limited stock'
  },
  {
    title: 'Samsung Galaxy S24 Ultra 256GB',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    category: 'Mobiles',
    brand: 'Samsung',
    price: 116990,
    rating: 4.6,
    store: 'Croma',
    description:
      'Official retail bundle with Galaxy AI features, S Pen support, and store pickup options.',
    discount: 12,
    productLink: 'https://www.croma.com/',
    groupKey: 'samsung-galaxy-s24-ultra-256gb',
    specifications: {
      Display: '6.8-inch AMOLED',
      Processor: 'Snapdragon 8 Gen 3',
      Storage: '256GB',
      Color: 'Titanium Gray',
      Support: 'In-store assistance'
    },
    coupons: ['Store pickup bonus', 'Extended warranty offer']
  },
  {
    title: 'Apple MacBook Air M3 13-inch',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Laptops',
    brand: 'Apple',
    price: 104900,
    rating: 4.9,
    store: 'Apple Store',
    description:
      'Thin and silent laptop with the Apple M3 chip, Liquid Retina display, and excellent battery life.',
    discount: 5,
    productLink: 'https://www.apple.com/in/store',
    groupKey: 'macbook-air-m3-13',
    specifications: {
      Chip: 'Apple M3',
      Memory: '8GB unified memory',
      Storage: '256GB SSD',
      Display: '13.6-inch Liquid Retina',
      Battery: 'Up to 18 hours'
    },
    coupons: ['Education pricing eligible']
  },
  {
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
    groupKey: 'macbook-air-m3-13',
    specifications: {
      Chip: 'Apple M3',
      Memory: '8GB',
      Storage: '256GB SSD',
      Display: '13.6-inch',
      Keyboard: 'Backlit Magic Keyboard'
    },
    coupons: ['Rs. 5,000 instant bank discount', 'No-cost EMI'],
    isTrending: true
  },
  {
    title: 'Apple MacBook Air M3 13-inch',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    category: 'Laptops',
    brand: 'Apple',
    price: 97990,
    rating: 4.6,
    store: 'Vijay Sales',
    description:
      'Lightweight MacBook Air configuration with offline support and seasonal retail offers.',
    discount: 10,
    productLink: 'https://www.vijaysales.com/',
    groupKey: 'macbook-air-m3-13',
    specifications: {
      Chip: 'Apple M3',
      Memory: '8GB',
      Storage: '256GB SSD',
      Display: '13.6-inch',
      Weight: '1.24kg'
    },
    coupons: ['Retail card cashback', 'Free delivery']
  },
  {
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
      Charging: 'USB-C quick charge',
      Warranty: '1 year'
    },
    coupons: ['Extra Rs. 1,500 coupon', 'Prime delivery'],
    isTrending: true
  },
  {
    title: 'Sony WH-1000XM5 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Headphones',
    brand: 'Sony',
    price: 28999,
    rating: 4.7,
    store: 'Flipkart',
    description:
      'Adaptive noise cancellation headphones with premium audio tuning and lightweight design.',
    discount: 18,
    productLink: 'https://www.flipkart.com/',
    groupKey: 'sony-wh-1000xm5',
    specifications: {
      Type: 'Wireless over-ear',
      Battery: '30 hours',
      Features: 'ANC, speak-to-chat',
      Connectivity: 'Bluetooth 5.2',
      Color: 'Black'
    },
    coupons: ['Exchange offer', 'Bank cashback']
  },
  {
    title: 'Sony WH-1000XM5 Wireless Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Headphones',
    brand: 'Sony',
    price: 27990,
    rating: 4.6,
    store: 'Reliance Digital',
    description:
      'Sony flagship headphones with excellent ANC, rich bass, and reliable after-sales support.',
    discount: 20,
    productLink: 'https://www.reliancedigital.in/',
    groupKey: 'sony-wh-1000xm5',
    specifications: {
      Type: 'Bluetooth headphones',
      Battery: '30 hours',
      Features: 'ANC, ambient mode',
      Charging: 'Fast charging',
      Support: 'Store support'
    },
    coupons: ['Instant cashback', 'Store pickup']
  },
  {
    title: 'Nike Pegasus 41 Running Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    brand: 'Nike',
    price: 8295,
    rating: 4.5,
    store: 'Nike',
    description:
      'Responsive everyday running shoes built for comfort, training miles, and casual wear.',
    discount: 8,
    productLink: 'https://www.nike.com/in/',
    groupKey: 'nike-pegasus-41',
    specifications: {
      Type: 'Road running',
      Upper: 'Engineered mesh',
      Cushioning: 'ReactX foam',
      Fit: 'Regular',
      Use: 'Daily training'
    },
    coupons: ['Member free shipping']
  },
  {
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
      Fit: 'Regular',
      Return: '14 days'
    },
    coupons: ['Extra 10% app coupon', 'Bank offer'],
    isTrending: true
  },
  {
    title: 'Nike Pegasus 41 Running Shoes',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Fashion',
    brand: 'Nike',
    price: 6999,
    rating: 4.3,
    store: 'AJIO',
    description:
      'Comfortable running sneaker with responsive ride and easy returns on select sizes.',
    discount: 24,
    productLink: 'https://www.ajio.com/',
    groupKey: 'nike-pegasus-41',
    specifications: {
      Type: 'Sneakers',
      Upper: 'Textile',
      Sole: 'Rubber',
      Fit: 'Regular',
      Return: 'Easy returns'
    },
    coupons: ['Fashion sale coupon', 'Wallet cashback']
  },
  {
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
    groupKey: 'boat-lunar-pro-lte',
    specifications: {
      Display: '1.39-inch AMOLED',
      Battery: 'Up to 7 days',
      Features: 'Bluetooth calling',
      Sensors: 'Heart rate, SpO2',
      Water: 'IP68'
    },
    coupons: ['Lightning deal', 'Rs. 200 coupon'],
    isTrending: true
  },
  {
    title: 'boAt Lunar Pro LTE Smartwatch',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Wearables',
    brand: 'boAt',
    price: 2799,
    rating: 4.1,
    store: 'Flipkart',
    description:
      'Feature-packed smartwatch for calls, fitness, sports modes, and daily notifications.',
    discount: 58,
    productLink: 'https://www.flipkart.com/',
    groupKey: 'boat-lunar-pro-lte',
    specifications: {
      Display: 'AMOLED',
      Battery: '7 days',
      Features: 'Calling, sports modes',
      Sensors: 'SpO2, heart rate',
      Warranty: '1 year'
    },
    coupons: ['Super coins offer', 'Card discount']
  },
  {
    title: 'LG 55-inch 4K Ultra HD Smart TV',
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    brand: 'LG',
    price: 45990,
    rating: 4.5,
    store: 'Croma',
    description:
      'Large 4K smart TV with rich colors, streaming apps, voice assistant support, and slim bezels.',
    discount: 34,
    productLink: 'https://www.croma.com/',
    groupKey: 'lg-55-4k-smart-tv',
    specifications: {
      Display: '55-inch 4K UHD',
      Panel: 'LED',
      Audio: '20W speakers',
      Smart: 'webOS',
      Ports: 'HDMI, USB'
    },
    coupons: ['Free installation', 'Bank cashback'],
    isTrending: true
  },
  {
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
    groupKey: 'lg-55-4k-smart-tv',
    specifications: {
      Display: '55-inch UHD',
      Panel: 'LED',
      Audio: 'AI Sound',
      Smart: 'webOS',
      Support: 'Store support'
    },
    coupons: ['Free wall mount', 'Instant cashback']
  },
  {
    title: 'Dyson V12 Detect Slim Vacuum Cleaner',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80',
    category: 'Home Appliances',
    brand: 'Dyson',
    price: 44900,
    rating: 4.7,
    store: 'Dyson',
    description:
      'Cordless vacuum cleaner with dust illumination, powerful suction, and lightweight handling.',
    discount: 10,
    productLink: 'https://www.dyson.in/',
    groupKey: 'dyson-v12-detect-slim',
    specifications: {
      Type: 'Cordless vacuum',
      Runtime: 'Up to 60 minutes',
      Filtration: 'Advanced HEPA',
      Weight: '2.2kg',
      Warranty: '2 years'
    },
    coupons: ['Free accessory kit']
  },
  {
    title: 'Dyson V12 Detect Slim Vacuum Cleaner',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=900&q=80',
    category: 'Home Appliances',
    brand: 'Dyson',
    price: 39990,
    rating: 4.6,
    store: 'Amazon',
    description:
      'Powerful cordless vacuum with laser dust detection, multiple cleaning heads, and easy wall charging.',
    discount: 20,
    productLink: 'https://www.amazon.in/',
    groupKey: 'dyson-v12-detect-slim',
    specifications: {
      Type: 'Cordless vacuum',
      Runtime: '60 minutes',
      Filtration: 'HEPA',
      Attachments: 'Multi-surface tools',
      Charging: 'Wall dock'
    },
    coupons: ['Bank discount', 'No-cost EMI']
  }
];

module.exports = mockProducts;
