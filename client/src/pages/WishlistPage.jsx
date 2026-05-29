import { Heart, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { wishlistService } from '../services/wishlistService';
import { getProductGroup, getProductId } from '../utils/formatters';

const WishlistPage = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const products = await wishlistService.getWishlist();
    setWishlist(products);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const bestDealPrices = useMemo(() => {
    return wishlist.reduce((acc, product) => {
      const key = getProductGroup(product);
      acc[key] = Math.min(acc[key] ?? Infinity, product.price);
      return acc;
    }, {});
  }, [wishlist]);

  const remove = async (product) => {
    const next = await wishlistService.remove(getProductId(product));
    setWishlist(next);
  };

  return (
    <section className="page-shell py-8">
      <div className="mb-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-100">
          <Heart size={22} />
        </span>
        <div>
          <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">
            Wishlist
          </p>
          <h1 className="text-3xl font-black">Saved products</h1>
        </div>
      </div>

      {loading ? (
        <div className="surface p-6 text-sm text-slate-500 dark:text-slate-300">Loading wishlist...</div>
      ) : wishlist.length === 0 ? (
        <EmptyState
          title="Your wishlist is empty"
          message="Save products while browsing and come back here when you are ready to compare."
          action={
            <Link to="/search" className="btn-primary">
              <Search size={16} /> Find deals
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard
              key={getProductId(product)}
              product={product}
              isBestDeal={product.price === bestDealPrices[getProductGroup(product)]}
              onWishlist={remove}
              inWishlist
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default WishlistPage;
