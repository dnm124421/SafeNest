import React from 'react';
import { Link } from 'react-router-dom';
import { useNetwork } from '../../hooks/useNetwork';
import { getLastSyncLabel } from '../../utils/offlineDB';

interface OfflineBannerProps {
  usingBundled?: boolean;
  cachedAt?: string | null;
}

/**
 * OfflineBanner (adapted from RoadSOS, MIT License).
 * SAFETY EXCEPTION: Instant visibility, zero animation.
 */
export function OfflineBanner({ usingBundled = false, cachedAt }: OfflineBannerProps) {
  const isOnline = useNetwork();
  const savedTime = cachedAt || getLastSyncLabel();

  if (isOnline && !usingBundled) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-risk-caution text-on-risk-caution border-b border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-3 md:px-page-margin-desktop py-2 flex flex-wrap items-center justify-between gap-2 text-label-md font-label">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {isOnline ? 'cloud_done' : 'cloud_off'}
          </span>
          <span>
            {!isOnline ? (
              <>
                <strong>You are offline.</strong> Showing saved data
                {savedTime ? ` (Saved ${savedTime})` : ''}. Emergency numbers above always work.
              </>
            ) : (
              <>
                <strong>Live map directory unavailable.</strong> Showing bundled India directory
                {savedTime ? ` (Saved ${savedTime})` : ''}.
              </>
            )}
          </span>
        </div>
        {!isOnline && (
          <Link
            to="/offline"
            className="px-3 py-1 rounded-full bg-light-on-background text-white font-label text-label-sm whitespace-nowrap"
          >
            Open Offline Card
          </Link>
        )}
      </div>
    </div>
  );
}
