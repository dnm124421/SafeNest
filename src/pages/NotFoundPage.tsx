import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-page-margin py-10 pb-24 lg:pb-10">
      <section className="max-w-lg w-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 md:p-8 flex flex-col items-start gap-4">
        <span className="font-mono text-label-sm uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
          ERROR 404
        </span>
        <div className="flex items-center gap-4">
          <img
            src="/images/404_not_found/embedded_1.png"
            alt="Saathi looking at a missing page"
            className="w-24 h-24 object-contain shrink-0"
          />
          <div>
            <h1 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight">
              We couldn&apos;t find{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                that page.
              </span>
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              The link may have moved. Your local alerts and safe places are one tap away.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Go to Home</span>
          </Link>
          <Link
            to="/safe-places"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
          >
            <span>Safe Places</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
