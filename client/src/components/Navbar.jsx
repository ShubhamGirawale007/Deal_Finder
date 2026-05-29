import { LogOut, Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import { useTheme } from '../hooks/useTheme';

const navClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-100'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const links = (
    <>
      <NavLink to="/search" className={navClass} onClick={() => setOpen(false)}>
        Deals
      </NavLink>
      {isAuthenticated && (
        <>
          <NavLink to="/wishlist" className={navClass} onClick={() => setOpen(false)}>
            Wishlist
          </NavLink>
          <NavLink to="/dashboard" className={navClass} onClick={() => setOpen(false)}>
            Dashboard
          </NavLink>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="page-shell">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-950 text-white dark:bg-white dark:text-slate-950">
              <ShoppingBag size={21} />
            </span>
            <span>
              <span className="block text-lg font-black">DealFinder</span>
              <span className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                Compare smarter
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">{links}</nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              className="btn-secondary px-3"
              aria-label="Toggle color theme"
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {isAuthenticated ? (
              <>
                <span className="hidden text-sm text-slate-500 dark:text-slate-400 lg:inline">
                  Hi, {user?.name}
                </span>
                <button type="button" onClick={handleLogout} className="btn-secondary">
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">
                  Login
                </Link>
                <Link to="/register" className="btn-primary">
                  Register
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 md:hidden dark:border-slate-700"
            aria-label="Open menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="grid gap-3 border-t border-slate-200 py-4 md:hidden dark:border-slate-800">
            <Link
              to="/search"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium dark:bg-slate-900"
            >
              <Search size={16} /> Search deals
            </Link>
            {links}
            <button type="button" onClick={toggleTheme} className="btn-secondary justify-start">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />} Toggle theme
            </button>
            {isAuthenticated ? (
              <div className="grid gap-2">
                <button type="button" onClick={handleLogout} className="btn-secondary justify-start">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary">
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary">
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
