import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import logo from './assets/logo.jpg';
import LanguageSwitcher from './LanguageSwitcher';
import { NAV_ITEMS } from './AdminSidebar';
import { logoutUser, getCurrentUser } from './services/firebaseService';
import LogoutIcon from '@mui/icons-material/Logout';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const PUBLIC_SITE_URL = process.env.REACT_APP_PUBLIC_SITE_URL || 'https://www.mmkind.com.my';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const signedIn = !!getCurrentUser();

  const handleLogout = async () => {
    await logoutUser();
    setMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) =>
    path === '/admin-portal' ? location.pathname === path : location.pathname.startsWith(path);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-20 w-full items-center justify-between px-4 md:px-8">
        <Link
          to={signedIn ? '/admin-portal' : '/'}
          className="flex items-center gap-3 text-primary"
          onClick={() => setMenuOpen(false)}
        >
          <img src={logo} alt="MMK Industries" className="h-10 w-10 rounded-full object-cover" />
          <span className="text-xl font-bold tracking-tight">
            MMK <span className="hidden sm:inline">Industries</span> Admin
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={PUBLIC_SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 hover:text-primary"
          >
            View site <OpenInNewIcon className="!h-4 !w-4" />
          </a>
          <LanguageSwitcher />
          {signedIn && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 hover:text-primary"
            >
              <LogoutIcon className="!h-5 !w-5" /> Logout
            </button>
          )}
        </div>

        <button
          className="rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          {signedIn && (
            <nav className="flex flex-col">
              {NAV_ITEMS.map(({ key, label, path, icon: Icon }) => (
                <Link
                  key={key}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wider ${
                    isActive(path) ? 'bg-primary/10 text-primary' : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="!h-5 !w-5" /> {label}
                </Link>
              ))}
            </nav>
          )}
          <div className="mt-2 flex items-center justify-between border-t border-gray-100 pt-3">
            <LanguageSwitcher />
            <div className="flex items-center gap-2">
              <a href={PUBLIC_SITE_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-2 text-sm font-semibold text-gray-700">
                View site
              </a>
              {signedIn && (
                <button onClick={handleLogout} className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-gray-700">
                  <LogoutIcon className="!h-5 !w-5" /> Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
