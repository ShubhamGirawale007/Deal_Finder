const Product = require('../models/Product');
const SearchCache = require('../models/SearchCache');
const amazonProvider = require('./providers/amazonProvider');
const cromaProvider = require('./providers/cromaProvider');
const demoProvider = require('./providers/demoProvider');
const flipkartProvider = require('./providers/flipkartProvider');

const providers = [amazonProvider, flipkartProvider, cromaProvider, demoProvider];

const cacheMinutes = () => Number(process.env.SEARCH_CACHE_TTL_MINUTES || 30);

const getCacheKey = (query, filters = {}) =>
  JSON.stringify({
    query: String(query || '').trim().toLowerCase(),
    filters
  });

const applyInMemoryFilters = (products, filters = {}) => {
  const minPrice = Number(filters.minPrice) || 0;
  const maxPrice = Number(filters.maxPrice) || Infinity;
  const rating = Number(filters.rating) || 0;
  const brands = filters.brand ? String(filters.brand).split(',').filter(Boolean) : [];
  const categories = filters.category ? String(filters.category).split(',').filter(Boolean) : [];
  const stores = filters.store ? String(filters.store).split(',').filter(Boolean) : [];

  return products.filter((product) => {
    const matchesList = (value, list) =>
      list.length === 0 ||
      list.some((item) => String(value).toLowerCase() === String(item).toLowerCase());

    return (
      Number(product.price) >= minPrice &&
      Number(product.price) <= maxPrice &&
      Number(product.rating || 0) >= rating &&
      matchesList(product.brand, brands) &&
      matchesList(product.category, categories) &&
      matchesList(product.store, stores)
    );
  });
};

const sortProducts = (products, sort = 'lowest-price') => {
  const nextProducts = [...products];

  if (sort === 'highest-price') {
    return nextProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === 'highest-discount') {
    return nextProducts.sort((a, b) => b.discount - a.discount || a.price - b.price);
  }

  if (sort === 'top-rated') {
    return nextProducts.sort((a, b) => b.rating - a.rating || b.discount - a.discount);
  }

  return nextProducts.sort((a, b) => a.price - b.price);
};

const upsertExternalProducts = async (products) => {
  const savedProducts = await Promise.all(
    products.map((product) => {
      const filter = product.externalId
        ? { externalId: product.externalId }
        : { store: product.store, productLink: product.productLink };

      return Product.findOneAndUpdate(
        filter,
        {
          $set: {
            ...product,
            lastFetchedAt: new Date()
          }
        },
        {
          new: true,
          setDefaultsOnInsert: true,
          upsert: true
        }
      );
    })
  );

  return savedProducts;
};

const readCache = async (cacheKey) => {
  const cached = await SearchCache.findOne({
    cacheKey,
    expiresAt: { $gt: new Date() }
  });

  return cached
    ? {
        products: cached.products,
        providerStatus: cached.providerStatus,
        source: cached.source,
        cached: true
      }
    : null;
};

const writeCache = async (cacheKey, query, filters, payload) => {
  const expiresAt = new Date(Date.now() + cacheMinutes() * 60 * 1000);

  await SearchCache.findOneAndUpdate(
    { cacheKey },
    {
      $set: {
        cacheKey,
        query,
        filters,
        products: payload.products,
        providerStatus: payload.providerStatus,
        source: payload.source,
        expiresAt
      }
    },
    { upsert: true }
  );
};

const searchDatabase = async (query, filters = {}, sort = 'lowest-price') => {
  const expression = new RegExp(query, 'i');
  const dbFilters = {
    $or: [
      { title: expression },
      { description: expression },
      { category: expression },
      { brand: expression },
      { store: expression }
    ]
  };

  if (filters.minPrice || filters.maxPrice) {
    dbFilters.price = {};
    if (filters.minPrice) dbFilters.price.$gte = Number(filters.minPrice);
    if (filters.maxPrice) dbFilters.price.$lte = Number(filters.maxPrice);
  }

  if (filters.rating) {
    dbFilters.rating = { $gte: Number(filters.rating) };
  }

  ['brand', 'category', 'store'].forEach((key) => {
    if (filters[key]) {
      dbFilters[key] = { $in: String(filters[key]).split(',').filter(Boolean) };
    }
  });

  const products = await Product.find(dbFilters).limit(48);
  return sortProducts(products, sort);
};

const searchAcrossStores = async (query, filters = {}) => {
  const trimmedQuery = String(query || '').trim();

  if (!trimmedQuery) {
    return {
      products: [],
      providerStatus: [],
      source: 'database',
      cached: false
    };
  }

  const cacheKey = getCacheKey(trimmedQuery, filters);
  const cached = await readCache(cacheKey);

  if (cached) {
    return cached;
  }

  const enabledProviders = providers.filter((provider) => provider.isConfigured());
  const providerStatus = [];
  let products = [];
  let source = 'database';

  if (enabledProviders.length > 0) {
    const settled = await Promise.allSettled(
      enabledProviders.map(async (provider) => ({
        provider: provider.name,
        products: await provider.search(trimmedQuery)
      }))
    );

    settled.forEach((result, index) => {
      const providerName = enabledProviders[index].name;

      if (result.status === 'fulfilled') {
        providerStatus.push({
          provider: providerName,
          ok: true,
          count: result.value.products.length
        });
        products.push(...result.value.products);
      } else {
        providerStatus.push({
          provider: providerName,
          ok: false,
          error: result.reason.message
        });
      }
    });

    if (products.length > 0) {
      products = await upsertExternalProducts(products);
      source = 'providers';
    }
  }

  if (products.length === 0) {
    products = await searchDatabase(trimmedQuery, filters, filters.sort);
  } else {
    products = sortProducts(applyInMemoryFilters(products, filters), filters.sort);
  }

  const payload = {
    products,
    providerStatus,
    source,
    cached: false
  };

  await writeCache(cacheKey, trimmedQuery, filters, payload);
  return payload;
};

module.exports = { searchAcrossStores };
