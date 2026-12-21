import React from 'react';
import { EmergencyFacility } from '../../utils/bundledFacilities';

const CATEGORY_ICON: Record<string, { icon: string; color: string }> = {
  hospital: { icon: 'local_hospital', color: 'text-risk-severe' },
  police: { icon: 'local_police', color: 'text-light-primary dark:text-dark-primary' },
  ambulance: { icon: 'ambulance', color: 'text-risk-severe' },
  fire: { icon: 'local_fire_department', color: 'text-risk-high' },
  shelter: { icon: 'night_shelter', color: 'text-risk-safe' },
};

interface ContactCardProps {
  contact: EmergencyFacility;
}

/**
 * Facility contact card (adapted from RoadSOS, MIT License).
 * Direct tel: dialing (no demo dial blocker) and explicit Unverified label when unverified.
 */
export function ContactCard({ contact }: ContactCardProps) {
  const { name, category, distance, phone, lat, lon, source, unverified } = contact;
  const phoneClean = phone ? phone.replace(/\s+/g, '') : null;
  const callHref = phoneClean ? `tel:${phoneClean}` : null;
  const mapsHref = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
  const cat = CATEGORY_ICON[category] || { icon: 'location_on', color: 'text-light-primary' };

  return (
    <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md flex flex-col gap-2.5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          <span className={`material-symbols-outlined text-title-lg shrink-0 mt-0.5 ${cat.color}`} aria-hidden="true">
            {cat.icon}
          </span>
          <div className="min-w-0">
            <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {name}
            </h3>
            <p className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant capitalize">
              {category} • {typeof distance === 'number' ? `${distance.toFixed(1)} km` : 'Nearby'}
            </p>
          </div>
        </div>
        {(unverified || source === 'OpenStreetMap') && (
          <span className="px-2 py-0.5 rounded-full bg-risk-caution-container text-on-risk-caution-container font-label text-label-sm shrink-0">
            Unverified
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant">
        {callHref ? (
          <a
            href={callHref}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              call
            </span>
            <span>{phone}</span>
          </a>
        ) : (
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No phone listed
          </span>
        )}

        <a
          href={mapsHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
        >
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            directions
          </span>
          <span>Directions</span>
        </a>
      </div>
    </article>
  );
}
