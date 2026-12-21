import React from 'react';
import { Phone, RefreshCw } from 'lucide-react';
import { RiskBadge } from '../components/ui/RiskBadge';
import { getLastSyncLabel } from '../utils/offlineDB';
import { getEmergencyNumbers } from '../utils/emergencyNumbers';

export function OfflinePage() {
  const savedTime = getLastSyncLabel() || '10:30';
  const nums = getEmergencyNumbers('IN');

  return (
    <main className="flex-1 flex items-center justify-center px-page-margin py-10 pb-24 lg:pb-10">
      <section className="max-w-lg w-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-6 md:p-8 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <RiskBadge level="caution" label="Offline" />
            <RiskBadge level="safe" label="Saved" />
          </div>
          <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Saved {savedTime}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <img
            src="/images/offline_mode/embedded_1.png"
            alt="Saved offline safety card"
            className="w-24 h-24 object-contain shrink-0"
          />
          <div>
            <h1 className="font-display text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight">
              You&apos;re offline,{' '}
              <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                safety info is saved.
              </span>
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
              Live updates resume when signal returns. Your shelter and helplines still work.
            </p>
          </div>
        </div>

        <div className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-4 flex flex-col gap-1.5">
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

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <a
            href="tel:112"
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-full bg-risk-severe text-on-risk-severe font-label text-label-md"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call 112</span>
          </a>
        </div>
      </section>
    </main>
  );
}
