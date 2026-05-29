import { api } from './api';
import {
  buildFallbackHistory,
  fallbackMeta,
  fallbackProducts
} from '../utils/mockProducts';
import { getProductGroup, getProductId } from '../utils/formatters';

const normalizeArrayParam = (value) => {
  if (!value) {
    return [];
  }

  if (Array.isArray(value)) {
    return value.filter(Boolean);
  }

  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

const matchesList = (productValue, selectedValues) => {
  if (!selectedValues.length) {
    return true;
  }

  return selectedValues.some(
    (value) => productValue.toLowerCase() === String(value).toLowerCase()
  );
};

const filterFallbackProducts = (params = {}) => {
  const search = (params.search || params.q || '').toLowerCase();
  const categories = normalizeArrayParam(params.category);
  const brands = normalizeArrayParam(params.brand);
  const stores = normalizeArrayParam(params.store);
  const minPrice = Number(params.minPrice) || 0;
  const maxPrice = Number(params.maxPrice) || Infinity;
  const rating = Number(params.rating) || 0;

  const filtered = fallbackProducts.filter((product) => {
    const searchable = [
      product.title,
      product.description,
      product.category,
      product.brand,
      product.store
    ]
      .join(' ')
      .toLowerCase();

    return (
      (!search || searchable.includes(search)) &&
      matchesList(product.category, categories) &&
      matchesList(product.brand, brands) &&
      matchesList(product.store, stores) &&
      product.price >= minPrice &&
      product.price <= maxPrice &&
      product.rating >= rating
    );
  });

  const sort = params.sort || 'lowest-price';
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'highest-price') return b.price - a.price;
    if (sort === 'highest-discount') return b.discount - a.discount || a.price - b.price;
    if (sort === 'top-rated') return b.rating - a.rating || b.discount - a.discount;
    return a.price - b.price;
  });

  return sorted;
};

export const productService = {
  async getProducts(params = {}) {
    try {
      const hasSearch = Boolean(params.search || params.q);
      const { data } = await api.get(hasSearch ? '/search' : '/products', { params });
      return { ...data, offline: false };
    } catch (error) {
      const products = filterFallbackProducts(params);

      return {
        products,
        offline: true,
        pagination: {
          page: 1,
          pages: 1,
          total: products.length
        }
      };
    }
  },

  async getDeals() {
    try {
      const { data } = await api.get('/products/deals/today');
      return { products: data, offline: false };
    } catch (error) {
      return {
        products: fallbackProducts
          .filter((product) => product.isTrending)
          .sort((a, b) => b.discount - a.discount)
          .slice(0, 8),
        offline: true
      };
    }
  },

  async getFilterMeta() {
    try {
      const { data } = await api.get('/products/meta/filters');
      return data;
    } catch (error) {
      return fallbackMeta;
    }
  },

  async getSuggestions(query) {
    if (!query?.trim()) {
      return [];
    }

    try {
      const { data } = await api.get('/products/suggestions', {
        params: { q: query }
      });
      return data;
    } catch (error) {
      const normalized = query.toLowerCase();
      return [
        ...new Set(
          fallbackProducts
            .flatMap((product) => [product.title, product.brand, product.category])
            .filter((value) => value.toLowerCase().includes(normalized))
        )
      ].slice(0, 8);
    }
  },

  async getProduct(id) {
    try {
      const { data } = await api.get(`/products/${id}`);
      return { ...data, offline: false };
    } catch (error) {
      const product = fallbackProducts.find((item) => getProductId(item) === id);

      if (!product) {
        throw error;
      }

      return {
        product,
        sellerComparison: fallbackProducts
          .filter((item) => getProductGroup(item) === getProductGroup(product))
          .sort((a, b) => a.price - b.price),
        priceHistory: buildFallbackHistory(product),
        relatedProducts: fallbackProducts
          .filter(
            (item) => item.category === product.category && getProductId(item) !== getProductId(product)
          )
          .slice(0, 4),
        offline: true
      };
    }
  }
};
