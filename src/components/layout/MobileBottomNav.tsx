import React from 'react';
import { NavLink } from 'react-router-dom';
import { Bell, Building2, Home, Map, MessageSquare } from 'lucide-react';

const MOBILE_TABS = [
  { to: '/', label: 'Home', Icon: Home },
  { to: '/map', label: 'Map', Icon: Map },
  { to: '/assistant', label: 'Ask', Icon: MessageSquare },
  { to: '/alerts', label: 'Alerts', Icon: Bell },
  { to: '/safe-places', label: 'Places', Icon: Building2 },
];

export function MobileBottomNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant px-2 py-1.5 grid grid-cols-5"
    >
      {MOBILE_TABS.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 min-h-[48px] font-label text-label-sm transition-colors duration-state-change ${
              isActive
                ? 'text-light-primary dark:text-dark-primary font-bold'
                : 'text-light-outline dark:text-dark-outline'
            }`
          }
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
