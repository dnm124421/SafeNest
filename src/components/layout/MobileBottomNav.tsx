import React from 'react';
import { NavLink } from 'react-router-dom';

const MOBILE_TABS = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/map', label: 'Map', icon: 'map' },
  { to: '/assistant', label: 'Ask', icon: 'chat_bubble' },
  { to: '/alerts', label: 'Alerts', icon: 'notifications' },
  { to: '/safe-places', label: 'Places', icon: 'night_shelter' },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant px-2 py-1.5 grid grid-cols-5"
    >
      {MOBILE_TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center min-h-[48px] font-label text-label-sm transition-colors duration-state-change ${
              isActive
                ? 'text-light-primary dark:text-dark-primary font-bold'
                : 'text-light-outline dark:text-dark-outline'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-title-lg"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span>{tab.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
