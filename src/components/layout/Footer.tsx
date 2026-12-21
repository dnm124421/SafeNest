import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <>
      <div className="w-full overflow-hidden dark:hidden pointer-events-none select-none -mb-2" aria-hidden="true">
        <img
          src="/images/home_desktop/image_11.png"
          width={1476}
          height={201}
          loading="lazy"
          alt=""
          className="w-full h-16 object-cover object-bottom opacity-90"
        />
      </div>

      <footer className="bg-light-surface dark:bg-dark-surface border-t border-light-outline-variant dark:border-dark-outline-variant pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-xl flex flex-wrap items-center justify-between gap-gutter-lg">
          <div>
            <h2 className="font-serif italic text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Stay Ready, <span className="text-light-primary dark:text-dark-primary">Stay Safe</span>
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Need help right now or want to report a local hazard?
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-3 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <Link to="/about" className="hover:text-light-primary dark:hover:text-dark-primary">
                About &amp; Contact
              </Link>
              <Link to="/offline" className="hover:text-light-primary dark:hover:text-dark-primary">
                Offline Card
              </Link>
              <Link to="/safe-places" className="hover:text-light-primary dark:hover:text-dark-primary">
                Helplines
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              to="/sos"
              className="inline-flex items-center gap-1.5 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
            >
              <span>Report / SOS</span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                north_east
              </span>
            </Link>
            <div className="flex items-center gap-3 font-mono text-mono-md tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <a href="tel:112" className="hover:text-light-primary font-bold">
                112
              </a>
              <span>•</span>
              <a href="tel:108" className="hover:text-light-primary">
                108
              </a>
              <span>•</span>
              <a href="tel:101" className="hover:text-light-primary">
                101
              </a>
              <span>•</span>
              <a href="tel:1078" className="hover:text-light-primary">
                1078
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
