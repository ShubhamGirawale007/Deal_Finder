const Product = require('../models/Product');
const PriceHistory = require('../models/PriceHistory');
const User = require('../models/User');

const listValues = (value) => {
  if (!value) {
    return undefined;
  }

  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

const buildFilters = (query) => {
  const filters = {};
  const search = query.search || query.q;
  const categories = listValues(query.category);
  const brands = listValues(query.brand);
  const stores = listValues(query.store);

  if (search) {
    const expression = new RegExp(search, 'i');
    filters.$or = [
      { title: expression },
      { description: expression },
      { category: expression },
      { brand: expression },
      { store: expression }
    ];
  }

  if (categories?.length) {
    filters.category = { $in: categories };
  }

  if (brands?.length) {
    filters.brand = { $in: brands };
  }

  if (stores?.length) {
    filters.store = { $in: stores };
  }

  if (query.minPrice || query.maxPrice) {
    filters.price = {};
    if (query.minPrice) {
      filters.price.$gte = Number(query.minPrice);
    }
    if (query.maxPrice) {
      filters.price.$lte = Number(query.maxPrice);
    }
  }

  if (query.rating) {
    filters.rating = { $gte: Number(query.rating) };
  }

  return filters;
};

const resolveSort = (sort = 'lowest-price') => {
  const options = {
    'lowest-price': { price: 1 },
    'highest-price': { price: -1 },
    'highest-discount': { discount: -1, price: 1 },
    'top-rated': { rating: -1, discount: -1 },
    newest: { createdAt: -1 }
  };

  return options[sort] || options['lowest-price'];
};

const rememberSearch = async (userId, query) => {
  if (!userId || !query) {
    return;
  }

  await User.findByIdAndUpdate(userId, {
    $pull: { recentSearches: query }
  });

  await User.findByIdAndUpdate(userId, {
    $push: {
      recentSearches: {
        $each: [query],
        $position: 0,
        $slice: 8
      }
    }
  });
};

const getProducts = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 12, 48);
    const filters = buildFilters(req.query);
    const sort = resolveSort(req.query.sort);

    const [products, total] = await Promise.all([
      Product.find(filters)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit),
      Product.countDocuments(filters)
    ]);

    await rememberSearch(req.user?._id, req.query.search || req.query.q);

    res.json({
      products,
      pagination: {
        page,
        pages: Math.ceil(total / limit) || 1,
        total
      }
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const [sellerComparison, priceHistory, relatedProducts] = await Promise.all([
      Product.find({ groupKey: product.groupKey }).sort({ price: 1 }),
      PriceHistory.find({ productId: product._id }).sort({ date: 1 }).limit(30),
      Product.find({
        _id: { $ne: product._id },
        category: product.category
      })
        .sort({ discount: -1, rating: -1 })
        .limit(4)
    ]);

    res.json({
      product,
      sellerComparison,
      priceHistory,
      relatedProducts
    });
  } catch (error) {
    next(error);
  }
};

const getSuggestions = async (req, res, next) => {
  try {
    const q = req.query.q?.trim();

    if (!q) {
      return res.json([]);
    }

    const expression = new RegExp(q, 'i');
    const products = await Product.find({
      $or: [{ title: expression }, { brand: expression }, { category: expression }]
    })
      .select('title brand category')
      .limit(10);

    const suggestions = [
      ...new Set(
        products.flatMap((product) => [product.title, product.brand, product.category])
      )
    ].slice(0, 8);

    res.json(suggestions);
  } catch (error) {
    next(error);
  }
};

const getDealOfTheDay = async (req, res, next) => {
  try {
    const products = await Product.find({})
      .sort({ isTrending: -1, discount: -1, rating: -1 })
      .limit(8);

    res.json(products);
  } catch (error) {
    next(error);
  }
};

const getFilterMeta = async (req, res, next) => {
  try {
    const [brands, categories, stores] = await Promise.all([
      Product.distinct('brand'),
      Product.distinct('category'),
      Product.distinct('store')
    ]);

    res.json({
      brands: brands.sort(),
      categories: categories.sort(),
      stores: stores.sort()
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  buildFilters,
  getDealOfTheDay,
  getFilterMeta,
  getProductById,
  getProducts,
  getSuggestions,
  resolveSort
};
