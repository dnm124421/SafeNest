import React from 'react';
import { Phone } from 'lucide-react';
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
        <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap shrink-0">
          India Helplines
        </span>
        <div className="flex items-center gap-2 font-mono text-label-sm font-bold tabular-nums shrink-0">
          <a
            href={`tel:${nums.general}`}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-risk-severe text-on-risk-severe whitespace-nowrap"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>SOS {nums.general}</span>
          </a>
          <a
            href={`tel:${nums.ambulance}`}
            className="px-2.5 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            Ambulance {nums.ambulance}
          </a>
          <a
            href={`tel:${nums.fire}`}
            className="px-2.5 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            Fire {nums.fire}
          </a>
          <a
            href={`tel:${nums.police}`}
            className="px-2.5 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            Police {nums.police}
          </a>
          <a
            href={`tel:${nums.disaster}`}
            className="px-2.5 py-0.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
          >
            Disaster {nums.disaster}
          </a>
        </div>
      </div>
    </div>
  );
}
