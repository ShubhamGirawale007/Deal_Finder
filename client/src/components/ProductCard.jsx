import { ExternalLink, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency, getProductId } from '../utils/formatters';

const ProductCard = ({ product, isBestDeal = false, onWishlist, inWishlist = false }) => {
  const productId = getProductId(product);

  return (
    <article className="surface group overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
      <Link to={`/products/${productId}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {isBestDeal && (
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white">
                Best deal
              </span>
            )}
            <span className="rounded-full bg-slate-950/85 px-2.5 py-1 text-xs font-bold text-white">
              {product.discount}% off
            </span>
          </div>
        </div>
      </Link>

      <div className="grid gap-3 p-4">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{product.store}</span>
            <span className="inline-flex items-center gap-1">
              <Star size={14} className="fill-amber-400 text-amber-400" /> {product.rating}
            </span>
          </div>
          <Link to={`/products/${productId}`} className="line-clamp-2 font-semibold hover:text-brand-700">
            {product.title}
          </Link>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{product.brand}</p>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xl font-black text-slate-950 dark:text-white">
              {formatCurrency(product.price)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Save with coupons and bank offers
            </p>
          </div>
          {onWishlist && (
            <button
              type="button"
              onClick={() => onWishlist(product)}
              className={`flex h-10 w-10 items-center justify-center rounded-lg border transition ${
                inWishlist
                  ? 'border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-900 dark:bg-rose-950'
                  : 'border-slate-200 text-slate-500 hover:border-rose-200 hover:text-rose-600 dark:border-slate-700 dark:text-slate-300'
              }`}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              title={inWishlist ? 'Saved' : 'Save to wishlist'}
            >
              <Heart size={18} className={inWishlist ? 'fill-current' : ''} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Link to={`/products/${productId}`} className="btn-secondary px-3">
            Details
          </Link>
          <a href={product.productLink} target="_blank" rel="noreferrer" className="btn-primary px-3">
            Buy <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
