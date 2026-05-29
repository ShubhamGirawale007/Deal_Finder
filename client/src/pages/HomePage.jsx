import { ArrowRight, BadgePercent, BellRing, LineChart, ShieldCheck } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useWishlistActions } from '../hooks/useWishlistActions';
import { productService } from '../services/productService';
import { getProductGroup, getProductId } from '../utils/formatters';

const HomePage = () => {
  const [deals, setDeals] = useState([]);
  const [offline, setOffline] = useState(false);
  const { toggleWishlist, wishlistIds } = useWishlistActions();

  useEffect(() => {
    productService.getDeals().then(({ products, offline: isOffline }) => {
      setDeals(products);
      setOffline(Boolean(isOffline));
    });
  }, []);

  const bestDealPrices = useMemo(() => {
    return deals.reduce((acc, product) => {
      const key = getProductGroup(product);
      acc[key] = Math.min(acc[key] ?? Infinity, product.price);
      return acc;
    }, {});
  }, [deals]);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-slate-950">
        <img
          src="https://images.unsplash.com/photo-1607083206968-13611e3d76db?auto=format&fit=crop&w=1800&q=80"
          alt="Online shopping deal discovery"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/55" />
        <div className="page-shell py-16 sm:py-20 lg:py-24">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/12 px-3 py-1 text-sm font-semibold text-cyan-100 ring-1 ring-white/20">
              Smart price comparison for real shoppers
            </span>
            <h1 className="mt-5 text-4xl font-black text-white sm:text-5xl lg:text-6xl">
              DealFinder
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-100 sm:text-lg">
              Search once, compare stores, inspect price history, save products, and set alerts
              before a deal disappears.
            </p>
            <div className="mt-8 max-w-2xl">
              <SearchBar size="large" />
            </div>
            {offline && (
              <p className="mt-3 text-sm text-cyan-100">
                Demo data is active until your backend and MongoDB Atlas connection are configured.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Compare prices', 'Find the lowest seller price in seconds.', BadgePercent],
            ['Track history', 'Spot genuine drops with weekly price charts.', LineChart],
            ['Save favorites', 'Keep product shortlists ready for payday.', ShieldCheck],
            ['Price alerts', 'Set target prices and know when to buy.', BellRing]
          ].map(([title, text, Icon]) => (
            <div key={title} className="surface p-5">
              <Icon className="text-brand-600" size={24} />
              <h2 className="mt-4 font-black">{title}</h2>
              <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-shell pb-14">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">
              Deal of the day
            </p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">Trending discounts</h2>
          </div>
          <Link to="/search?sort=highest-discount" className="btn-secondary w-fit">
            View all deals <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deals.map((product) => (
            <ProductCard
              key={getProductId(product)}
              product={product}
              isBestDeal={product.price === bestDealPrices[getProductGroup(product)]}
              onWishlist={toggleWishlist}
              inWishlist={wishlistIds.includes(getProductId(product))}
            />
          ))}
        </div>
      </section>
    </>
  );
};

export default HomePage;
