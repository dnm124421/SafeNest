import React from 'react';
import { getEmergencyNumbers } from '../../utils/emergencyNumbers';

/**
 * Persistent India emergency numbers bar rendered on every page (even offline).
 * SAFETY EXCEPTION: Instant visibility, high contrast, zero animation.
 */
export function EmergencyNumbersBar() {
  const nums = getEmergencyNumbers('IN');

  return (
    <div
      role="region"
      aria-label="India emergency helpline numbers"
      className="bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-3 md:px-page-margin-desktop py-1.5 flex items-center justify-between gap-2 overflow-x-auto">
        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap shrink-0">
          India Helplines:
        </span>
        <div className="flex items-center gap-2 md:gap-3 font-mono text-label-sm font-bold tabular-nums shrink-0">
          <a
            href={`tel:${nums.general}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-risk-severe text-on-risk-severe whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              call
            </span>
            <span>SOS {nums.general}</span>
          </a>
          <a
            href={`tel:${nums.ambulance}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            <span>Ambulance {nums.ambulance}</span>
          </a>
          <a
            href={`tel:${nums.fire}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            <span>Fire {nums.fire}</span>
          </a>
          <a
            href={`tel:${nums.police}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            <span>Police {nums.police}</span>
          </a>
          <a
            href={`tel:${nums.disaster}`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            <span>Disaster {nums.disaster}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
