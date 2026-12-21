import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Fixed Red SOS Button.
 * SAFETY EXCEPTION: Always visible instantly and never animated.
 */
export function FloatingSOS() {
  const { pathname } = useLocation();
  if (pathname === '/sos') return null;

  return (
    <Link
      to="/sos"
      aria-label="Open SOS emergency help"
      className="fixed right-4 bottom-24 lg:right-6 lg:bottom-6 z-40 inline-flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-risk-severe text-on-risk-severe shadow-xl border-2 border-white font-label text-label-sm lg:text-label-md"
    >
      <span>SOS</span>
    </Link>
  );
}
