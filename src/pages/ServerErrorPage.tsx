import React from 'react';
import { Link } from 'react-router-dom';

export function ServerErrorPage() {
  return (
    <main className="flex-1 flex items-center justify-center px-page-margin py-gutter-xl">
      <section className="max-w-lg w-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md shadow-sm">
        <img
          src="/images/server_error/embedded_1.png"
          alt="Server connection interrupted"
          className="w-48 md:w-56 h-40 md:h-44 object-contain"
        />
        <span className="font-mono text-label-sm uppercase tracking-eyebrow text-risk-high font-bold">
          TEMPORARY ISSUE
        </span>
        <h1 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface">
          Something went wrong{' '}
          <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
            on our side.
          </span>
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Our ward data feed is restarting. For urgent help, call emergency services directly using 112 or 108.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              refresh
            </span>
            <span>Reload</span>
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-lg"
          >
            <span>Go to Home</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
