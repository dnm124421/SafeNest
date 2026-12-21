import React, { useState } from 'react';
import { setManualLocation, clearManualLocation } from '../../hooks/useLocation';

const PRESET_AREAS = [
  { label: 'Pune — Ward 4 (Demo)', lat: 18.5204, lon: 73.8567 },
  { label: 'Mumbai — Dadar', lat: 19.0178, lon: 72.8478 },
  { label: 'Delhi — Connaught Place', lat: 28.6315, lon: 77.2167 },
  { label: 'Bengaluru — Indiranagar', lat: 12.9784, lon: 77.6408 },
  { label: 'Chennai — Adyar', lat: 13.0012, lon: 80.2565 },
  { label: 'Nagpur — Civil Lines', lat: 21.1498, lon: 79.0806 },
];

interface ManualAreaModalProps {
  open: boolean;
  onClose: () => void;
  currentLandmark?: string;
}

export function ManualAreaModal({ open, onClose, currentLandmark }: ManualAreaModalProps) {
  const [areaName, setAreaName] = useState(currentLandmark || '');

  if (!open) return null;

  const handleSelectPreset = (p: (typeof PRESET_AREAS)[number]) => {
    setManualLocation(p.lat, p.lon, p.label);
    onClose();
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const label = areaName.trim();
    if (!label) return;
    // Anchor custom area name to Ward 4 Pune coordinates if no geocoder is available offline
    setManualLocation(18.5204, 73.8567, label);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="manual-area-title"
      className="fixed inset-0 z-50 bg-dusk-deep/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <h2 id="manual-area-title" className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            Set your area manually
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-10 h-10 rounded-full bg-light-surface-container dark:bg-dark-surface-container inline-flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          When GPS is off or denied, pick a city/ward or type your area name so emergency messages and local shelters stay accurate.
        </p>

        <form onSubmit={handleCustomSubmit} className="flex gap-2">
          <input
            type="text"
            value={areaName}
            onChange={(e) => setAreaName(e.target.value)}
            placeholder="e.g. Kothrud, Pune or Ward 4"
            aria-label="Area or ward name"
            className="flex-1 min-w-0 min-h-[48px] px-4 rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
          />
          <button
            type="submit"
            className="min-h-[48px] px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
          >
            Save
          </button>
        </form>

        <div className="flex flex-col gap-1.5">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Quick Indian wards &amp; cities:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {PRESET_AREAS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => handleSelectPreset(p)}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-left font-label text-label-sm text-light-on-surface dark:text-dark-on-surface hover:border-light-primary cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            clearManualLocation();
            onClose();
          }}
          className="min-h-[44px] px-4 py-2 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
        >
          Use live GPS instead
        </button>
      </div>
    </div>
  );
}
