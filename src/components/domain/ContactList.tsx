import React, { useMemo, useState } from 'react';
import { EmergencyFacility } from '../../utils/bundledFacilities';
import { ContactCard } from './ContactCard';

const CATEGORIES = ['All', 'Hospital', 'Police', 'Ambulance', 'Fire', 'Shelter'] as const;

interface ContactListProps {
  contacts: EmergencyFacility[];
  loading: boolean;
  source: 'live' | 'cache' | 'bundled';
  cachedAt: string | null;
}

export function ContactList({ contacts, loading, source, cachedAt }: ContactListProps) {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');

  const filtered = useMemo(() => {
    if (cat === 'All') return contacts;
    return contacts.filter((c) => c.category.toLowerCase() === cat.toLowerCase());
  }, [contacts, cat]);

  return (
    <section className="flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
          Nearby emergency help
        </h2>
        <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {source === 'live'
            ? 'Live OpenStreetMap (Unverified)'
            : source === 'cache'
            ? `Saved ${cachedAt || 'locally'}`
            : 'Bundled India directory'}
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCat(item)}
            className={`min-h-[44px] px-4 py-1.5 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer ${
              cat === item
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Finding nearby hospitals, police, fire, and shelters...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-2xl p-gutter-lg text-center font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          No {cat.toLowerCase()} entries found nearby. Try &ldquo;All&rdquo; or use the national helplines above.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
          {filtered.slice(0, 12).map((c) => (
            <ContactCard key={c.id} contact={c} />
          ))}
        </div>
      )}
    </section>
  );
}
