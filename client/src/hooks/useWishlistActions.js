import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './useAuth.jsx';
import { wishlistService } from '../services/wishlistService';
import { getProductId } from '../utils/formatters';

export const useWishlistActions = () => {
  const [wishlistIds, setWishlistIds] = useState([]);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const loadWishlist = async () => {
    if (!isAuthenticated) {
      setWishlistIds([]);
      return;
    }

    const wishlist = await wishlistService.getWishlist();
    setWishlistIds(wishlist.map(getProductId));
  };

  useEffect(() => {
    loadWishlist();
  }, [isAuthenticated]);

  const toggleWishlist = async (product) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const productId = getProductId(product);
    const nextWishlist = wishlistIds.includes(productId)
      ? await wishlistService.remove(productId)
      : await wishlistService.add(productId);

    setWishlistIds(nextWishlist.map(getProductId));
  };

  return {
    wishlistIds,
    toggleWishlist,
    refreshWishlist: loadWishlist
  };
};
