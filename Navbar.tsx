import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Newspaper } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/category/ai-tools', label: 'AI Tools' },
  { to: '/category/make-money-online', label: 'Make Money Online' },
  { to: '/category/digital-skills', label: 'Digital Skills' },
  { to: '/category/technology', label: 'Technology' },
  { to: '/about', label: 'About Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-lg font-black text-sky-300">
            N
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-tight text-navy-900">
              NAIJA DIGITAL GUIDE
            </span>
            <span className="hidden text-[11px] font-medium text-sky-700 sm:block">
              Learn. Discover. Earn. Safely.
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-navy-50 text-navy-900'
                    : 'text-slate-600 hover:bg-navy-50 hover:text-navy-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md p-2 text-navy-900 hover:bg-navy-50 lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-navy-100 bg-white lg:hidden"
        >
          <div className="container-site flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm font-semibold ${
                    isActive
                      ? 'bg-navy-50 text-navy-900'
                      : 'text-slate-600 hover:bg-navy-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 mb-3 inline-flex items-center gap-2 rounded-md bg-navy-900 px-3 py-3 text-sm font-semibold text-white"
            >
              <Newspaper className="h-4 w-4" /> Contact Us
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
