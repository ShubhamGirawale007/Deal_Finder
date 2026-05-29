require('dotenv').config();

const connectDB = require('../config/db');
const Product = require('../models/Product');
const PriceHistory = require('../models/PriceHistory');
const mockProducts = require('./mockProducts');

const createHistoryForProduct = (product) => {
  const today = new Date();
  const points = [];

  for (let index = 11; index >= 0; index -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - index * 7);

    const drift = 1 + (index - 5) * 0.012;
    const seasonalDrop = product.discount > 25 ? 0.96 : 1;
    const price = Math.max(
      Math.round((product.price * drift * seasonalDrop + (index % 3) * 350) / 10) * 10,
      499
    );

    points.push({
      productId: product._id,
      price,
      date
    });
  }

  return points;
};

const seedProductsIfNeeded = async () => {
  const count = await Product.countDocuments();

  if (count > 0) {
    return;
  }

  const products = await Product.insertMany(mockProducts);
  const history = products.flatMap(createHistoryForProduct);
  await PriceHistory.insertMany(history);

  console.log(`Seeded ${products.length} products and ${history.length} price history points`);
};

const resetAndSeedProducts = async () => {
  await connectDB();
  await Product.deleteMany({});
  await PriceHistory.deleteMany({});

  const products = await Product.insertMany(mockProducts);
  const history = products.flatMap(createHistoryForProduct);
  await PriceHistory.insertMany(history);

  console.log(`Reset and seeded ${products.length} products`);
  process.exit(0);
};

if (require.main === module) {
  resetAndSeedProducts().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = { seedProductsIfNeeded };
