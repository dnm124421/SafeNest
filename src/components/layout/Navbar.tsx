import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../context/ThemeContext';
import { useNetwork } from '../../hooks/useNetwork';
import { setAppLanguage } from '../../i18n';

const NAV_ITEMS = [
  { to: '/', key: 'nav.home', fallback: 'Home' },
  { to: '/map', key: 'nav.map', fallback: 'Map' },
  { to: '/assistant', key: 'nav.assistant', fallback: 'Assistant' },
  { to: '/alerts', key: 'nav.alerts', fallback: 'Alerts' },
  { to: '/safe-places', key: 'nav.safePlaces', fallback: 'Safe Places' },
  { to: '/about', key: 'nav.about', fallback: 'About' },
];

const LANGS: ('en' | 'hi' | 'mr')[] = ['en', 'hi', 'mr'];

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const isOnline = useNetwork();
  const { t, i18n } = useTranslation();
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 96 && y > lastY.current + 6) {
        setHidden(true);
      } else if (y < lastY.current - 6 || y <= 48) {
        setHidden(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant transition-transform duration-200 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 md:px-page-margin-desktop py-2.5 md:py-gutter-md flex items-center justify-between gap-2 md:gap-gutter-md">
        <Link to="/" className="flex items-center gap-2 md:gap-gutter-sm shrink-0">
          <span className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
            <span className="material-symbols-outlined text-title-md md:text-title-lg" aria-hidden="true">
              shield
            </span>
          </span>
          <span className="font-title text-title-md md:text-title-lg text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
            SurakshaSetu
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-label text-label-md transition-colors duration-state-change ${
                  isActive
                    ? 'text-light-primary dark:text-dark-primary font-bold'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
                }`
              }
            >
              {t(item.key, item.fallback)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 md:gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              const cur = (i18n.language || 'en').split('-')[0] as 'en' | 'hi' | 'mr';
              const next = LANGS[(LANGS.indexOf(cur) + 1) % LANGS.length];
              setAppLanguage(next);
            }}
            aria-label="Switch language (English, Hindi, Marathi)"
            className="inline-flex items-center justify-center min-h-[40px] md:min-h-[44px] px-2.5 md:px-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-label-sm font-bold text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            {(i18n.language || 'en').split('-')[0].toUpperCase()}
          </button>
          <Link
            to="/offline"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant font-mono text-mono-md whitespace-nowrap hover:border-light-primary transition-colors duration-state-change"
            title="View offline mode status"
          >
            <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-risk-safe' : 'bg-risk-caution'}`} />
            <span>{isOnline ? 'Online • Ward 4' : 'Offline • Saved'}</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-light-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <Link
            to="/sos"
            className="inline-flex items-center gap-1 md:gap-1.5 min-h-[44px] md:min-h-[48px] px-3 md:px-5 py-1.5 md:py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm md:text-label-md whitespace-nowrap hover:opacity-95 transition-opacity duration-state-change"
          >
            <span>Report / SOS</span>
            <span className="material-symbols-outlined text-label-md md:text-label-lg" aria-hidden="true">
              north_east
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
