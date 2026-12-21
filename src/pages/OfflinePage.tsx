import React from 'react';
import { RiskBadge } from '../components/ui/RiskBadge';
import { getLastSyncLabel } from '../utils/offlineDB';
import { getEmergencyNumbers } from '../utils/emergencyNumbers';

export function OfflinePage() {
  const savedTime = getLastSyncLabel() || '10:30';
  const nums = getEmergencyNumbers('IN');
  return (
    <main className="flex-1 flex items-center justify-center px-page-margin py-gutter-xl">
      <section className="max-w-lg w-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-lg md:p-gutter-xl flex flex-col items-center text-center gap-gutter-md shadow-sm">
        <img
          src="/images/offline_mode/embedded_1.png"
          alt="Saved offline safety card"
          className="w-48 md:w-56 h-40 md:h-44 object-contain"
        />
        <div className="flex items-center gap-2">
          <RiskBadge level="caution" label="Offline" icon="cloud_off" />
          <RiskBadge level="safe" label="Saved" />
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Saved {savedTime}
          </span>
        </div>
        <h1 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface">
          You&apos;re offline,{' '}
          <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
            safety info is saved.
          </span>
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Live sensor updates will resume when signal returns. Your nearest shelter and emergency numbers still work.
        </p>
        <div className="w-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 text-left flex flex-col gap-2">
          <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Saved Ward 4 Card
          </p>
          <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Nearest shelter: Lokmanya Cooling Centre (450 m)
          </p>
          <p className="font-mono text-label-md text-light-on-surface dark:text-dark-on-surface font-bold">
            Helplines: {nums.general} • {nums.ambulance} • {nums.fire} • {nums.disaster}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 w-full">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              refresh
            </span>
            <span>Try again</span>
          </button>
          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-lg"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>Call 112</span>
          </a>
        </div>
      </section>
    </main>
  );
}
