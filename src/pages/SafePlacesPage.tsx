import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Check,
  Download,
  HeartPulse,
  Phone,
  ShieldCheck,
  Snowflake,
  Waves,
} from 'lucide-react';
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
  tags: string[];
  details: string;
  phone: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const PLACES: SafePlace[] = [
  {
    id: 'lokmanya',
    kind: 'cooling',
    name: 'Lokmanya Cooling Centre',
    distance: '450 m',
    statusLevel: 'safe',
    statusLabel: 'Open',
    tags: ['Drinking water', 'Wheelchair'],
    details: 'Open 09:00–21:00 • Capacity 80 • Verified today • Demo',
    phone: '112',
    Icon: Snowflake,
  },
  {
    id: 'clinic',
    kind: 'hospital',
    name: 'Ward 4 Health Clinic',
    distance: '900 m',
    statusLevel: 'caution',
    statusLabel: 'Call first',
    tags: ['First aid', 'ORS stock'],
    details: 'Open 24h emergency • Verified yesterday • Demo',
    phone: '108',
    Icon: HeartPulse,
  },
  {
    id: 'saraswati',
    kind: 'shelter',
    name: 'Saraswati School Shelter',
    distance: '1.2 km',
    statusLevel: 'safe',
    statusLabel: 'Open',
    tags: ['High ground', '200 beds'],
    details: 'Flood shelter • Backup generator • Demo',
    phone: '1078',
    Icon: Building2,
  },
];

const HELPLINES = [
  { label: 'Emergency', num: '112', primary: true },
  { label: 'Ambulance', num: '108', primary: false },
  { label: 'Fire', num: '101', primary: false },
  { label: 'Disaster', num: '1078', primary: false },
];

const FILTERS: { kind: PlaceKind; label: string }[] = [
  { kind: 'all', label: 'All stops (3)' },
  { kind: 'cooling', label: 'Cooling centre' },
  { kind: 'hospital', label: 'Hospital' },
  { kind: 'shelter', label: 'Shelter' },
  { kind: 'water', label: 'Water point' },
];

export function SafePlacesPage() {
  const [kind, setKind] = useState<PlaceKind>('all');
  const [savedCard, setSavedCard] = useState(false);

  const visible = kind === 'all' ? PLACES : PLACES.filter((p) => p.kind === kind);

  return (
    <div className="pb-24 lg:pb-0">
      {/* Compact Editorial Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
              SAFE PLACES &amp; HELPLINES
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight mt-0.5">
              Help is <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">close.</span>
            </h1>
          </div>

          <Link
            to="/map"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-label text-label-md"
          >
            <span>View map</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Streamlined 4-Helpline Ledger */}
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop pb-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {HELPLINES.map((h) => (
            <a
              key={h.num}
              href={`tel:${h.num}`}
              className={`rounded-xl px-4 py-3 flex items-center justify-between gap-2 border ${
                h.primary
                  ? 'bg-risk-severe text-on-risk-severe border-risk-severe'
                  : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              <div>
                <span className="block font-label text-[11px] opacity-85">{h.label}</span>
                <span className="font-mono text-title-lg font-bold tabular-nums">{h.num}</span>
              </div>
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-xl">
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <EyebrowHeading
              eyebrow="NEARBY PLACES"
              title={
                <>
                  Verified <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">safe stops.</span>
                </>
              }
            />
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {FILTERS.map((f) => (
                <button
                  key={f.kind}
                  type="button"
                  onClick={() => setKind(f.kind)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
                    kind === f.kind
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-xl p-8 flex flex-col items-center text-center gap-3">
              <img
                src="/images/safe_places_helplines_desktop/image_2.png"
                alt="No matching safe places found"
                className="w-36 h-24 object-contain"
              />
              <p className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                No water points listed in this demo filter
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Tap &ldquo;All stops&rdquo; to see cooling centres, clinics, and shelters near Ward 4.
              </p>
            </div>
          ) : (
            <div className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl divide-y divide-light-outline-variant dark:divide-dark-outline-variant overflow-hidden">
              {visible.map(({ id, name, distance, statusLevel, statusLabel, tags, details, phone, Icon }) => (
                <article key={id} className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                          {name}
                        </h3>
                        <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          • {distance}
                        </span>
                        <RiskBadge level={statusLevel} label={statusLabel} />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded bg-light-surface-container dark:bg-dark-surface-container font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <p className="font-body text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {details}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-label-md"
                    >
                      Call {phone}
                    </a>
                    <Link
                      to="/map"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
                    >
                      Go
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <section className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex items-center gap-4">
            <img
              src="/images/safe_places_helplines_desktop/embedded_2.png"
              alt="Saved offline emergency card"
              className="w-20 h-20 object-contain rounded-lg bg-light-surface-container dark:bg-dark-surface-container shrink-0"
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
                className="self-start inline-flex items-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer"
              >
                {savedCard ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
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
