import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services/productService';

const SearchBar = ({ initialQuery = '', size = 'default' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState([]);
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handler = setTimeout(async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      const next = await productService.getSuggestions(query);
      setSuggestions(next);
    }, 220);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    const handleClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const submitSearch = (value = query) => {
    const trimmed = value.trim();

    if (!trimmed) {
      navigate('/search');
      return;
    }

    setFocused(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitSearch();
        }}
        className={`flex items-center rounded-lg border border-slate-200 bg-white shadow-soft transition focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:ring-brand-950 ${
          size === 'large' ? 'p-2' : 'p-1.5'
        }`}
      >
        <Search className="ml-2 text-slate-400" size={size === 'large' ? 22 : 18} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          placeholder="Search mobiles, laptops, headphones, shoes..."
          className={`min-w-0 flex-1 bg-transparent px-3 text-slate-900 outline-none placeholder:text-slate-400 dark:text-white ${
            size === 'large' ? 'py-3 text-base sm:text-lg' : 'py-2 text-sm'
          }`}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSuggestions([]);
            }}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        )}
        <button type="submit" className="btn-primary px-4 sm:px-5">
          Search
        </button>
      </form>

      {focused && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-900">
          {suggestions.map((suggestion) => (
            <button
              type="button"
              key={suggestion}
              onClick={() => submitSearch(suggestion)}
              className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Search size={15} className="text-slate-400" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
