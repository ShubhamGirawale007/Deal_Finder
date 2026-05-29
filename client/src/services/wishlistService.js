import { api } from './api';
import { fallbackProducts } from '../utils/mockProducts';
import { getProductId } from '../utils/formatters';

const KEY = 'dealfinder:wishlist';

const getLocalIds = () => JSON.parse(localStorage.getItem(KEY) || '[]');

const setLocalIds = (ids) => {
  localStorage.setItem(KEY, JSON.stringify([...new Set(ids)]));
};

const getLocalWishlist = () => {
  const ids = getLocalIds();
  return fallbackProducts.filter((product) => ids.includes(getProductId(product)));
};

export const wishlistService = {
  async getWishlist() {
    try {
      const { data } = await api.get('/wishlist');
      return data;
    } catch (error) {
      return getLocalWishlist();
    }
  },

  async add(productId) {
    try {
      const { data } = await api.post(`/wishlist/${productId}`);
      return data;
    } catch (error) {
      setLocalIds([...getLocalIds(), productId]);
      return getLocalWishlist();
    }
  },

  async remove(productId) {
    try {
      const { data } = await api.delete(`/wishlist/${productId}`);
      return data;
    } catch (error) {
      setLocalIds(getLocalIds().filter((id) => id !== productId));
      return getLocalWishlist();
    }
  }
};
