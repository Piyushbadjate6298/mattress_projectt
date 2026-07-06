import { Link, NavLink, Outlet } from 'react-router-dom';
import { FiMenu, FiShoppingBag, FiUser } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { customerNav } from '../constants/navigation.js';
import { toggleMobileMenu, closeMobileMenu } from '../redux/slices/uiSlice.js';

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${
    isActive ? 'text-gold' : 'text-slate-700 hover:text-primary'
  }`;

export default function MainLayout() {
  const dispatch = useDispatch();
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <div className="min-h-screen bg-white text-primary">
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <nav className="container-luxury flex h-20 items-center justify-between">
          <Link to="/" className="font-heading text-2xl font-extrabold tracking-wide">
            SOMNERA
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {customerNav.map((item) => (
              <NavLink key={item.href} to={item.href} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/cart"
              className="focus-ring relative rounded-full border border-slate-200 p-3 text-slate-700 hover:border-gold hover:text-primary"
              aria-label="Open cart"
            >
              <FiShoppingBag />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 rounded-full bg-gold px-1.5 text-xs font-bold text-primary">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/login"
              className="focus-ring hidden rounded-full border border-slate-200 p-3 text-slate-700 hover:border-gold hover:text-primary sm:inline-flex"
              aria-label="Login"
            >
              <FiUser />
            </Link>
            <button
              type="button"
              className="focus-ring rounded-full border border-slate-200 p-3 text-slate-700 md:hidden"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label="Open menu"
            >
              <FiMenu />
            </button>
          </div>
        </nav>

        {isMobileMenuOpen && (
          <div className="border-t border-slate-100 bg-white md:hidden">
            <div className="container-luxury flex flex-col gap-4 py-5">
              {customerNav.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  className={navLinkClass}
                  onClick={() => dispatch(closeMobileMenu())}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-primary py-10 text-white">
        <div className="container-luxury flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-xl font-bold">SOMNERA Mattresses & Foam</p>
            <p className="mt-1 text-sm text-slate-300">Premium comfort for modern homes.</p>
          </div>
          <p className="text-sm text-slate-300">Customer, franchise, dealer and distributor ready.</p>
        </div>
      </footer>
    </div>
  );
}
