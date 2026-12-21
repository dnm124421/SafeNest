import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';

export function ServerErrorPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-page-margin py-10 pb-24 lg:pb-10">
      <section className="max-w-lg w-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 md:p-8 flex flex-col items-start gap-4">
        <span className="font-mono text-label-sm uppercase tracking-eyebrow text-risk-high font-bold">
          TEMPORARY ISSUE
        </span>
        <div className="flex items-center gap-4">
          <img
            src="/images/server_error/embedded_1.png"
            alt="Server connection interrupted"
            className="w-24 h-24 object-contain shrink-0"
          />
          <div>
            <h1 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight">
              Something went wrong{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                on our side.
              </span>
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Our ward data feed is restarting. For urgent help, call 112 or 108 directly.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Reload</span>
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
          >
            <span>Go to Home</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
