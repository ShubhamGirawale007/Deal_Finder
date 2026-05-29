import { SlidersHorizontal } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { useWishlistActions } from '../hooks/useWishlistActions';
import { productService } from '../services/productService';
import { getProductGroup, getProductId } from '../utils/formatters';

const emptyFilters = {
  category: [],
  brand: [],
  store: [],
  minPrice: '',
  maxPrice: '',
  rating: ''
};

const SearchResultsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ brands: [], categories: [], stores: [] });
  const [filters, setFilters] = useState(emptyFilters);
  const [sort, setSort] = useState(searchParams.get('sort') || 'lowest-price');
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const { toggleWishlist, wishlistIds } = useWishlistActions();

  useEffect(() => {
    productService.getFilterMeta().then(setMeta);
  }, []);

  useEffect(() => {
    const nextSort = searchParams.get('sort') || 'lowest-price';
    setSort(nextSort);
  }, [searchParams]);

  useEffect(() => {
    const params = {
      search: query,
      sort,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      rating: filters.rating,
      category: filters.category.join(','),
      brand: filters.brand.join(','),
      store: filters.store.join(',')
    };

    setLoading(true);
    productService
      .getProducts(params)
      .then(({ products: nextProducts, offline: isOffline }) => {
        setProducts(nextProducts);
        setOffline(Boolean(isOffline));
      })
      .finally(() => setLoading(false));
  }, [query, sort, filters]);

  const bestDealPrices = useMemo(() => {
    return products.reduce((acc, product) => {
      const key = getProductGroup(product);
      acc[key] = Math.min(acc[key] ?? Infinity, product.price);
      return acc;
    }, {});
  }, [products]);

  const handleSort = (value) => {
    setSort(value);
    const next = new URLSearchParams(searchParams);

    if (value === 'lowest-price') {
      next.delete('sort');
    } else {
      next.set('sort', value);
    }

    setSearchParams(next);
  };

  return (
    <section className="page-shell py-8">
      <div className="grid gap-6">
        <div className="grid gap-4">
          <div>
            <p className="text-sm font-bold uppercase text-brand-700 dark:text-brand-100">
              Product search
            </p>
            <h1 className="mt-1 text-3xl font-black">
              {query ? `Best deals for "${query}"` : 'Browse every deal'}
            </h1>
          </div>
          <SearchBar initialQuery={query} />
          {offline && (
            <div className="rounded-lg border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-900 dark:border-cyan-900 dark:bg-cyan-950 dark:text-cyan-100">
              Showing built-in demo products because the API is not reachable yet.
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={() => setShowFilters((current) => !current)} className="btn-secondary w-fit lg:hidden">
            <SlidersHorizontal size={16} /> Filters
          </button>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {loading ? 'Finding the sharpest prices...' : `${products.length} products found`}
          </p>
          <select value={sort} onChange={(event) => handleSort(event.target.value)} className="input-field max-w-xs">
            <option value="lowest-price">Lowest price</option>
            <option value="highest-discount">Highest discount</option>
            <option value="top-rated">Top rated</option>
            <option value="highest-price">Highest price</option>
          </select>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
            <FilterSidebar
              filters={filters}
              meta={meta}
              onChange={setFilters}
              onClear={() => setFilters(emptyFilters)}
            />
          </div>

          {products.length === 0 && !loading ? (
            <EmptyState
              title="No matching deals"
              message="Try a broader search, clear a few filters, or search for a related category."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={getProductId(product)}
                  product={product}
                  isBestDeal={product.price === bestDealPrices[getProductGroup(product)]}
                  onWishlist={toggleWishlist}
                  inWishlist={wishlistIds.includes(getProductId(product))}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchResultsPage;
