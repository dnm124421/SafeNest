import React, { useState } from 'react';

interface LocationPrivacyCardProps {
  title?: string;
  description?: string;
  img?: string;
  checkboxLabel?: string;
}

export function LocationPrivacyCard({
  title = 'Location privacy',
  description = 'We use your location only when you tap Send.',
  img = '/images/dashboard_map_desktop/image_3.png',
  checkboxLabel = 'Share location on send',
}: LocationPrivacyCardProps) {
  const [checked, setChecked] = useState(true);

  return (
    <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex items-center gap-3">
      <img
        src={img}
        width={64}
        height={64}
        loading="lazy"
        alt="Saathi holding a location pin and padlock"
        className="w-16 h-16 rounded-lg object-cover shrink-0 bg-light-surface-container dark:bg-dark-surface-container"
      />
      <div className="flex-1 min-w-0">
        <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">{title}</p>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {description}
        </p>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
        aria-label={checkboxLabel}
        className="w-6 h-6 rounded text-light-primary focus:ring-light-primary shrink-0 cursor-pointer"
      />
    </article>
  );
}
