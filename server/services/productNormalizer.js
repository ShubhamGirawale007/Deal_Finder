const crypto = require('crypto');

const firstValue = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== '');

const toNumber = (value, fallback = 0) => {
  if (typeof value === 'number') {
    return value;
  }

  if (value && typeof value === 'object') {
    return toNumber(firstValue(value.amount, value.value, value.price), fallback);
  }

  const parsed = Number(String(value || '').replace(/[^\d.]/g, ''));
  return Number.isFinite(parsed) ? parsed : fallback;
};

const slugify = (value) =>
  String(value || 'product')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 80);

const stableExternalId = (store, link, title) => {
  const value = `${store}:${link || title}`;
  return crypto.createHash('sha1').update(value).digest('hex');
};

const calculateDiscount = (price, originalPrice, rawDiscount) => {
  const discount = toNumber(rawDiscount, 0);

  if (discount > 0) {
    return Math.min(Math.round(discount), 95);
  }

  if (originalPrice > price && price > 0) {
    return Math.min(Math.round(((originalPrice - price) / originalPrice) * 100), 95);
  }

  return 0;
};

const pickImage = (raw) => {
  const image = firstValue(
    raw.image,
    raw.imageUrl,
    raw.thumbnail,
    raw.thumbnailUrl,
    raw.productImage,
    raw.images?.[0],
    raw.images?.[0]?.url
  );

  return typeof image === 'object' ? image.url : image;
};

const normalizeExternalProduct = (raw, store) => {
  const title = firstValue(raw.title, raw.name, raw.productName, raw.displayName);
  const productLink = firstValue(raw.productLink, raw.url, raw.link, raw.deepLink);
  const price = toNumber(firstValue(raw.price, raw.currentPrice, raw.salePrice, raw.offerPrice));
  const originalPrice = toNumber(firstValue(raw.originalPrice, raw.mrp, raw.listPrice), price);
  const discount = calculateDiscount(
    price,
    originalPrice,
    firstValue(raw.discount, raw.discountPercentage, raw.discountPercent)
  );

  if (!title || !productLink || !price) {
    return null;
  }

  return {
    title: String(title).trim(),
    image:
      pickImage(raw) ||
      'https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=900&q=80',
    category: firstValue(raw.category, raw.categoryName, 'General'),
    brand: firstValue(raw.brand, raw.brandName, 'Unknown'),
    price,
    originalPrice,
    rating: Math.min(toNumber(firstValue(raw.rating, raw.averageRating), 0), 5),
    store,
    description: firstValue(raw.description, raw.shortDescription, `${title} from ${store}`),
    discount,
    productLink,
    groupKey: slugify(firstValue(raw.groupKey, raw.model, title)),
    specifications: raw.specifications || raw.attributes || {},
    coupons: raw.coupons || raw.offers || [],
    stockStatus: raw.stockStatus || (raw.inStock === false ? 'Out of stock' : 'In stock'),
    externalId: firstValue(raw.id, raw.productId, raw.sku) || stableExternalId(store, productLink, title),
    sourceProvider: store.toLowerCase().replace(/\s+/g, '-'),
    lastFetchedAt: new Date()
  };
};

module.exports = {
  normalizeExternalProduct,
  slugify,
  toNumber
};
