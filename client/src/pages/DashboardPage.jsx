import { BellRing, Heart, Search, TrendingDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import { alertService } from '../services/alertService';
import { wishlistService } from '../services/wishlistService';
import { formatCurrency, getProductId } from '../utils/formatters';

const DashboardPage = () => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const [nextWishlist, nextAlerts] = await Promise.all([
      wishlistService.getWishlist(),
      alertService.getAlerts()
    ]);
    setWishlist(nextWishlist);
    setAlerts(nextAlerts);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const removeAlert = async (alertId) => {
    const next = await alertService.remove(alertId);
    setAlerts(next);
  };

  const cards = [
    ['Saved products', wishlist.length, Heart],
    ['Active alerts', alerts.filter((alert) => alert.isActive).length, BellRing],
    ['Ready drops', alerts.filter((alert) => alert.shouldNotify).length, TrendingDown],
    ['Recent searches', user?.recentSearches?.length || 0, Search]
  ];

  return (
    <section className="page-shell py-8">
      <div className="mb-7">
        <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">
          Dashboard
        </p>
        <h1 className="mt-1 text-3xl font-black">Hi {user?.name}, here is your deal desk</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value, Icon]) => (
          <div key={label} className="surface p-5">
            <Icon size={23} className="text-brand-600" />
            <p className="mt-4 text-3xl font-black">{value}</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <div className="surface mt-6 p-6 text-sm text-slate-500 dark:text-slate-300">
          Loading dashboard...
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="surface overflow-hidden">
            <div className="border-b border-slate-200 p-5 dark:border-slate-800">
              <h2 className="text-xl font-black">Price alerts</h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {alerts.length === 0 ? (
                <div className="p-5 text-sm text-slate-500 dark:text-slate-400">
                  No alerts yet. Open a product page and set your target price.
                </div>
              ) : (
                alerts.map((alert) => (
                  <div key={alert.id} className="grid gap-4 p-5 sm:grid-cols-[1fr_auto] sm:items-center">
                    <div>
                      <Link to={`/products/${getProductId(alert.product)}`} className="font-bold hover:text-brand-700">
                        {alert.product?.title || 'Product unavailable'}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Target {formatCurrency(alert.targetPrice)}
                        {alert.product ? ` · Current ${formatCurrency(alert.product.price)}` : ''}
                      </p>
                      {alert.shouldNotify && (
                        <p className="mt-2 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-100">
                          Target reached
                        </p>
                      )}
                    </div>
                    <button type="button" onClick={() => removeAlert(alert.id)} className="btn-secondary">
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <aside className="grid h-fit gap-6">
            <div className="surface p-5">
              <h2 className="text-xl font-black">Recent searches</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {(user?.recentSearches || []).length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Your search history will appear here.
                  </p>
                ) : (
                  user.recentSearches.map((term) => (
                    <Link
                      key={term}
                      to={`/search?q=${encodeURIComponent(term)}`}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {term}
                    </Link>
                  ))
                )}
              </div>
            </div>

            <div className="surface p-5">
              <h2 className="text-xl font-black">Saved shortlist</h2>
              <div className="mt-4 grid gap-3">
                {wishlist.slice(0, 4).map((product) => (
                  <Link key={getProductId(product)} to={`/products/${getProductId(product)}`} className="flex gap-3 rounded-lg border border-slate-100 p-2 hover:border-brand-200 dark:border-slate-800">
                    <img src={product.image} alt={product.title} className="h-14 w-14 rounded-lg object-cover" />
                    <span>
                      <span className="line-clamp-1 text-sm font-bold">{product.title}</span>
                      <span className="text-sm text-slate-500 dark:text-slate-400">
                        {formatCurrency(product.price)}
                      </span>
                    </span>
                  </Link>
                ))}
                {wishlist.length === 0 && (
                  <p className="text-sm text-slate-500 dark:text-slate-400">No saved products yet.</p>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
};

export default DashboardPage;
