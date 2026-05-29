import { BellRing, ExternalLink, Heart, Star } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import PriceHistoryChart from '../components/PriceHistoryChart.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useAuth } from '../hooks/useAuth.jsx';
import { useWishlistActions } from '../hooks/useWishlistActions';
import { alertService } from '../services/alertService';
import { productService } from '../services/productService';
import {
  formatCurrency,
  getProductGroup,
  getProductId,
  normalizeSpecEntries
} from '../utils/formatters';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [bundle, setBundle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [targetPrice, setTargetPrice] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const { isAuthenticated } = useAuth();
  const { toggleWishlist, wishlistIds } = useWishlistActions();

  useEffect(() => {
    setLoading(true);
    productService
      .getProduct(id)
      .then(setBundle)
      .finally(() => setLoading(false));
  }, [id]);

  const product = bundle?.product;
  const lowestSeller = useMemo(() => {
    if (!bundle?.sellerComparison?.length) {
      return product;
    }

    return bundle.sellerComparison.reduce((best, current) =>
      current.price < best.price ? current : best
    );
  }, [bundle, product]);

  const createAlert = async (event) => {
    event.preventDefault();

    if (!isAuthenticated) {
      setAlertMessage('Please login to create a price alert.');
      return;
    }

    if (!targetPrice || Number(targetPrice) <= 0) {
      setAlertMessage('Enter a valid target price.');
      return;
    }

    await alertService.create({
      productId: getProductId(product),
      targetPrice: Number(targetPrice)
    });
    setAlertMessage('Price alert saved. You can manage it from your dashboard.');
    setTargetPrice('');
  };

  if (loading) {
    return (
      <section className="page-shell py-12">
        <div className="surface p-6 text-sm text-slate-500 dark:text-slate-300">
          Loading product intelligence...
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="page-shell py-12">
        <EmptyState title="Product not found" message="This product may have moved or expired." />
      </section>
    );
  }

  return (
    <section className="page-shell py-8">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid gap-6">
          <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
            <div className="surface overflow-hidden">
              <img src={product.image} alt={product.title} className="aspect-square h-full w-full object-cover" />
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 dark:bg-brand-950 dark:text-brand-100">
                  {product.category}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-100">
                  Best from {lowestSeller?.store}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-black sm:text-4xl">{product.title}</h1>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{product.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <span className="text-3xl font-black">{formatCurrency(product.price)}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  {product.discount}% off
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold">
                  <Star size={17} className="fill-amber-400 text-amber-400" /> {product.rating}
                </span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={product.productLink} target="_blank" rel="noreferrer" className="btn-primary">
                  Buy on {product.store} <ExternalLink size={16} />
                </a>
                <button type="button" onClick={() => toggleWishlist(product)} className="btn-secondary">
                  <Heart
                    size={16}
                    className={wishlistIds.includes(getProductId(product)) ? 'fill-rose-500 text-rose-500' : ''}
                  />
                  {wishlistIds.includes(getProductId(product)) ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>
          </div>

          <div className="surface p-5">
            <h2 className="text-xl font-black">Price history</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Weekly movement helps separate real drops from noisy sale labels.
            </p>
            <div className="mt-4">
              <PriceHistoryChart data={bundle.priceHistory || []} />
            </div>
          </div>

          <div className="surface overflow-hidden">
            <div className="border-b border-slate-200 p-5 dark:border-slate-800">
              <h2 className="text-xl font-black">Seller comparison</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <tr>
                    <th className="px-5 py-3">Store</th>
                    <th className="px-5 py-3">Price</th>
                    <th className="px-5 py-3">Discount</th>
                    <th className="px-5 py-3">Rating</th>
                    <th className="px-5 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bundle.sellerComparison.map((seller) => (
                    <tr key={getProductId(seller)} className="border-t border-slate-100 dark:border-slate-800">
                      <td className="px-5 py-4 font-semibold">{seller.store}</td>
                      <td className="px-5 py-4">{formatCurrency(seller.price)}</td>
                      <td className="px-5 py-4">{seller.discount}%</td>
                      <td className="px-5 py-4">{seller.rating}</td>
                      <td className="px-5 py-4">
                        <a href={seller.productLink} target="_blank" rel="noreferrer" className="font-bold text-brand-700">
                          Buy
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <aside className="grid h-fit gap-5">
          <div className="surface p-5">
            <h2 className="text-xl font-black">Set price-drop alert</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Choose your buy price and DealFinder will flag matching drops.
            </p>
            <form onSubmit={createAlert} className="mt-4 grid gap-3">
              <input
                type="number"
                min="1"
                value={targetPrice}
                onChange={(event) => setTargetPrice(event.target.value)}
                placeholder="Target price"
                className="input-field"
              />
              <button type="submit" className="btn-primary">
                <BellRing size={16} /> Save alert
              </button>
            </form>
            {alertMessage && (
              <p className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {alertMessage}
              </p>
            )}
          </div>

          <div className="surface p-5">
            <h2 className="text-xl font-black">Specifications</h2>
            <div className="mt-4 grid gap-3">
              {normalizeSpecEntries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between gap-4 border-b border-slate-100 pb-2 text-sm last:border-0 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400">{key}</span>
                  <span className="text-right font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface p-5">
            <h2 className="text-xl font-black">Available coupons</h2>
            <div className="mt-4 grid gap-2">
              {(product.coupons || []).map((coupon) => (
                <span key={coupon} className="rounded-lg border border-dashed border-brand-300 bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-800 dark:border-brand-800 dark:bg-brand-950 dark:text-brand-100">
                  {coupon}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {bundle.relatedProducts?.length > 0 && (
        <div className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">
                Related products
              </p>
              <h2 className="mt-1 text-2xl font-black">More in {product.category}</h2>
            </div>
            <Link to={`/search?q=${encodeURIComponent(product.category)}`} className="hidden text-sm font-bold text-brand-700 sm:block">
              Explore category
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bundle.relatedProducts.map((related) => (
              <ProductCard
                key={getProductId(related)}
                product={related}
                isBestDeal={getProductGroup(related) === getProductGroup(product)}
                onWishlist={toggleWishlist}
                inWishlist={wishlistIds.includes(getProductId(related))}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDetailsPage;
