import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RiskBadge, RiskLevel } from '../components/ui/RiskBadge';
import { EyebrowHeading } from '../components/ui/EyebrowHeading';
import { LocationPrivacyCard } from '../components/domain/LocationPrivacyCard';

type PlaceKind = 'all' | 'cooling' | 'hospital' | 'shelter' | 'water';

interface SafePlace {
  id: string;
  kind: Exclude<PlaceKind, 'all'>;
  name: string;
  distance: string;
  statusLevel: RiskLevel;
  statusLabel: string;
  statusIcon: string;
  cropClass: string;
  tags: string[];
  details: string;
  phone: string;
}

const PLACES: SafePlace[] = [
  {
    id: 'lokmanya',
    kind: 'cooling',
    name: 'Lokmanya Cooling Centre',
    distance: '450 m',
    statusLevel: 'safe',
    statusLabel: 'Open',
    statusIcon: 'check_circle',
    cropClass: 'object-left',
    tags: ['Drinking water', 'Wheelchair'],
    details: 'Open 09:00–21:00 • Capacity 80 • Verified today • Demo',
    phone: '02025550101',
  },
  {
    id: 'clinic',
    kind: 'hospital',
    name: 'Ward 4 Health Clinic',
    distance: '900 m',
    statusLevel: 'caution',
    statusLabel: 'Call first',
    statusIcon: 'info',
    cropClass: 'object-center',
    tags: ['First aid', 'ORS stock'],
    details: 'Open 24h emergency • Verified yesterday • Demo',
    phone: '02025550102',
  },
  {
    id: 'saraswati',
    kind: 'shelter',
    name: 'Saraswati School Shelter',
    distance: '1.2 km',
    statusLevel: 'safe',
    statusLabel: 'Open',
    statusIcon: 'check_circle',
    cropClass: 'object-right',
    tags: ['High ground', '200 beds'],
    details: 'Flood shelter • Backup generator • Demo',
    phone: '02025550103',
  },
];

const HELPLINES = [
  { label: 'Emergency', num: '112', primary: true, icon: 'call', iconColor: 'text-risk-severe' },
  { label: 'Ambulance', num: '108', primary: false, icon: 'medical_services', iconColor: 'text-light-primary dark:text-dark-primary' },
  { label: 'Fire', num: '101', primary: false, icon: 'local_fire_department', iconColor: 'text-risk-high' },
  { label: 'Disaster', num: '1078', primary: false, icon: 'support_agent', iconColor: 'text-light-primary dark:text-dark-primary' },
];

const FILTERS: { kind: PlaceKind; label: string; icon: string }[] = [
  { kind: 'all', label: 'All stops (3)', icon: 'apps' },
  { kind: 'cooling', label: 'Cooling centre', icon: 'ac_unit' },
  { kind: 'hospital', label: 'Hospital', icon: 'local_hospital' },
  { kind: 'shelter', label: 'Shelter', icon: 'night_shelter' },
  { kind: 'water', label: 'Water point', icon: 'water_drop' },
];

export function SafePlacesPage() {
  const [kind, setKind] = useState<PlaceKind>('all');
  const [savedCard, setSavedCard] = useState(false);

  const visible = kind === 'all' ? PLACES : PLACES.filter((p) => p.kind === kind);

  return (
    <div>
      {/* Illustrated Landscape Hero */}
      <section className="relative overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant min-h-[180px] flex items-center">
        <img
          src="/images/safe_places_helplines_desktop/embedded_1.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dusk-deep/65" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md">
          <div className="flex items-center gap-3">
            <span className="w-6 md:w-8 h-0.5 bg-white" />
            <span className="font-label text-label-sm uppercase tracking-eyebrow text-white/90">SAFE PLACES</span>
          </div>
          <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-white leading-tight tracking-tight">
            Help is <span className="font-serif italic font-semibold text-blue-200">close.</span>
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-white/90 max-w-xl">
            Cooling centres, shelters, hospitals, and verified water points near Ward 4.
          </p>
        </div>
      </section>

      {/* Helplines 4-Column Row (SAFETY EXCEPTION: Clean, instant, zero animation) */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-md">
          {HELPLINES.map((h) => (
            <div
              key={h.num}
              className="bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <span className="font-label text-label-sm md:text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {h.label}
                </span>
                <p className="font-mono text-headline-md md:text-headline-lg-mobile font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {h.num}
                </p>
              </div>
              <a
                href={`tel:${h.num}`}
                className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] md:min-h-[48px] px-4 py-2 rounded-full font-label text-label-md ${
                  h.primary
                    ? 'bg-risk-severe text-on-risk-severe'
                    : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                }`}
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  call
                </span>
                <span>Call</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl md:gap-gutter-2xl">
        {/* Nearby Places Header + Filter Chips */}
        <section className="flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <EyebrowHeading
              eyebrow="NEARBY PLACES"
              title={
                <>
                  Verified{' '}
                  <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">
                    safe stops.
                  </span>
                </>
              }
            />
            <Link
              to="/map"
              className="inline-flex items-center gap-1.5 min-h-[48px] px-5 py-2.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline text-light-primary dark:text-dark-primary font-label text-label-lg"
            >
              <span>View map</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                north_east
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {FILTERS.map((f) => {
              const active = kind === f.kind;
              return (
                <button
                  key={f.kind}
                  type="button"
                  onClick={() => setKind(f.kind)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {f.icon}
                  </span>
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          {visible.length === 0 ? (
            <div className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-2xl p-gutter-xl flex flex-col items-center text-center gap-3">
              <img
                src="/images/safe_places_helplines_desktop/image_2.png"
                alt="No matching safe places found"
                className="w-40 h-28 object-contain"
              />
              <p className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                No water points listed in this demo filter
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tap &ldquo;All stops&rdquo; to see cooling centres, clinics, and shelters near Ward 4.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg">
              {visible.map((p) => (
                <article
                  key={p.id}
                  className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl overflow-hidden flex flex-col shadow-sm"
                >
                  <div className="h-36 md:h-40 bg-light-surface-container dark:bg-dark-surface-container relative overflow-hidden">
                    <img
                      src="/images/safe_places_helplines_desktop/image_1.png"
                      alt=""
                      className={`w-full h-full object-cover ${p.cropClass}`}
                    />
                    <span className="absolute top-3 left-3 font-mono text-label-sm tabular-nums px-3 py-1 rounded-full bg-light-surface/95 text-light-on-surface border border-light-outline-variant">
                      {p.distance}
                    </span>
                    <RiskBadge
                      level={p.statusLevel}
                      label={p.statusLabel}
                      icon={p.statusIcon}
                      className="absolute top-3 right-3"
                    />
                    <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-light-surface/90 text-light-on-surface-variant font-mono text-[11px]">
                      Illustration • Demo
                    </span>
                  </div>
                  <div className="p-gutter-md md:p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {p.name}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <details className="pt-1">
                        <summary className="font-label text-label-md text-light-primary dark:text-dark-primary cursor-pointer">
                          Hours &amp; details
                        </summary>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                          {p.details}
                        </p>
                      </details>
                    </div>
                    <div className="flex items-center gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                      <a
                        href={`tel:${p.phone}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
                      >
                        Call
                      </a>
                      <Link
                        to="/map"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
                      >
                        Go
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Offline & Location Privacy Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
          <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex items-center gap-4 shadow-sm">
            <img
              src="/images/safe_places_helplines_desktop/embedded_2.png"
              alt="Saved offline emergency card"
              className="w-20 h-20 md:w-24 md:h-24 object-contain rounded-xl bg-light-surface-container dark:bg-dark-surface-container shrink-0"
            />
            <div className="flex-1 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <RiskBadge level="safe" label="Saved" />
                <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Last synced 10:30
                </span>
              </div>
              <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                Offline emergency card
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Nearest shelter, blood group, and helpline numbers stay available without signal.
              </p>
              <button
                type="button"
                onClick={() => setSavedCard(true)}
                className="self-start inline-flex items-center gap-2 min-h-[48px] px-5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {savedCard ? 'check' : 'download'}
                </span>
                <span>{savedCard ? 'Saved on device ✓' : 'Save on device'}</span>
              </button>
            </div>
          </section>

          <LocationPrivacyCard
            img="/images/safe_places_helplines_desktop/image_3.png"
            title="Sort by your distance"
            description="Your location stays on your phone and is never shared with third parties."
            checkboxLabel="Use approximate Ward 4 GPS"
          />
        </div>
      </main>
    </div>
  );
}
