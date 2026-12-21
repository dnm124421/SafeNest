import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CloudRain,
  Droplets,
  MapPin,
  Search,
  Thermometer,
  Wind,
  X,
} from 'lucide-react';
import { RiskBadge, RiskLevel } from '../components/ui/RiskBadge';
import { LocationPrivacyCard } from '../components/domain/LocationPrivacyCard';
import { useLocation } from '../hooks/useLocation';
import { ManualAreaModal } from '../components/domain/ManualAreaModal';
import { RealMap } from '../components/domain/RealMap';
import { ContactList } from '../components/domain/ContactList';
import { EmergencyFacility } from '../utils/bundledFacilities';
import { fetchNearbyHelp } from '../utils/overpassClient';

type ForecastRange = 'Today' | 'Tomorrow' | '7 days' | '30 days';
type HazardLayer = 'heat' | 'flood' | 'air' | 'water';

const LAYER_DATA: Record<
  HazardLayer,
  {
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
    level: RiskLevel;
    badge: string;
    metric: string;
    aqi: string;
    gauge: number;
  }
> = {
  heat: {
    label: 'Heat',
    Icon: Thermometer,
    level: 'high',
    badge: 'High heat',
    metric: '42°C',
    aqi: '65%',
    gauge: 78,
  },
  flood: {
    label: 'Flood',
    Icon: CloudRain,
    level: 'caution',
    badge: 'Caution • Rain',
    metric: '38 mm',
    aqi: '52%',
    gauge: 58,
  },
  air: {
    label: 'Air quality',
    Icon: Wind,
    level: 'caution',
    badge: 'Moderate AQI',
    metric: '64 AQI',
    aqi: '64%',
    gauge: 48,
  },
  water: {
    label: 'Water',
    Icon: Droplets,
    level: 'safe',
    badge: 'Safe • Supply',
    metric: '92%',
    aqi: '40%',
    gauge: 22,
  },
};

const RANGES: ForecastRange[] = ['Today', 'Tomorrow', '7 days', '30 days'];

export function MapPage() {
  const { location, source, setManualArea } = useLocation();
  const [range, setRange] = useState<ForecastRange>('Today');
  const [layer, setLayer] = useState<HazardLayer>('heat');
  const [search, setSearch] = useState('');
  const [manualOpen, setManualOpen] = useState(false);

  const mapLat = location?.lat ?? 18.5204;
  const mapLon = location?.lon ?? 73.8567;
  const [contacts, setContacts] = useState<EmergencyFacility[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [contactSource, setContactSource] = useState<'live' | 'cache' | 'bundled'>('bundled');
  const [cachedAt, setCachedAt] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoadingContacts(true);
    fetchNearbyHelp(mapLat, mapLon).then((res) => {
      if (cancelled) return;
      setContacts(res.contacts);
      setContactSource(res.source);
      setCachedAt(res.cachedAt);
      setLoadingContacts(false);
    });
    return () => {
      cancelled = true;
    };
  }, [mapLat, mapLon]);

  const active = LAYER_DATA[layer];
  const notFound =
    search.trim().length > 0 &&
    !'pune ward 4 lokmanya riverbank nala'.includes(search.trim().toLowerCase());

  return (
    <div>
      {/* Compact Editorial Toolbar Header */}
      <section className="bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-eyebrow text-light-primary dark:text-dark-primary font-bold">
              LIVE RISK MAP
            </span>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-md font-extrabold text-light-on-surface dark:text-dark-on-surface leading-tight mt-0.5">
              Your area. <span className="font-serif italic font-semibold text-light-primary dark:text-dark-primary">Right now.</span>
            </h1>
          </div>

          <div
            role="group"
            aria-label="Forecast range"
            className="bg-light-surface-container dark:bg-dark-surface-container p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-1 overflow-x-auto max-w-full"
          >
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`min-h-[40px] px-3.5 md:px-4 rounded-full font-label text-label-sm md:text-label-md whitespace-nowrap cursor-pointer transition-colors duration-state-change ${
                  range === r
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
        {/* Search Bar + Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 min-w-[240px] max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-4 py-1 flex items-center gap-2">
            <Search className="w-4 h-4 text-light-outline dark:text-dark-outline shrink-0" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ward, street, or landmark..."
              aria-label="Search map location"
              className="flex-1 min-h-[42px] border-0 bg-transparent font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="text-light-outline hover:text-light-primary cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(Object.keys(LAYER_DATA) as HazardLayer[]).map((key) => {
              const { label, Icon } = LAYER_DATA[key];
              const pressed = layer === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setLayer(key)}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                    pressed
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 65% Map / 35% Telemetry Panel Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <section className="lg:col-span-8 flex flex-col gap-gutter-md">
            {notFound ? (
              <div className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-xl p-8 flex flex-col items-center text-center gap-3 min-h-[340px] justify-center">
                <img
                  src="/images/dashboard_map_desktop/image_2.png"
                  width={160}
                  height={120}
                  alt="Saathi holding a magnifying glass over a map"
                  className="w-36 h-auto rounded-lg object-contain"
                />
                <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  We couldn&apos;t find &ldquo;{search}&rdquo;
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-sm">
                  Try searching for Ward 4, Riverbank, or Lokmanya Hall.
                </p>
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Reset map
                </button>
              </div>
            ) : (
              <div className="relative bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl h-[320px] md:h-[520px] overflow-hidden">
                <RealMap
                  lat={mapLat}
                  lon={mapLon}
                  contacts={contacts}
                  onMapTap={(tapLat, tapLon) =>
                    setManualArea(tapLat, tapLon, `${tapLat.toFixed(4)}, ${tapLon.toFixed(4)}`)
                  }
                />

                <button
                  type="button"
                  onClick={() => setManualOpen(true)}
                  className="absolute top-3 left-12 z-[400] bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-3.5 py-1.5 flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-light-primary dark:text-dark-primary" aria-hidden="true" />
                  <span className="font-mono text-label-sm text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {location?.landmark || (source === 'gps' ? 'Live GPS' : 'Pune Ward 4')} • {range} • Demo
                  </span>
                </button>

                <div className="absolute bottom-3 left-3 z-[400] bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-lg px-3 py-1.5 flex items-center gap-3 shadow-sm font-label text-label-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-risk-severe" /> Hospital
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-light-primary" /> Police
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-risk-safe" /> Shelter
                  </span>
                </div>
              </div>
            )}
          </section>

          <aside className="lg:col-span-4 flex flex-col gap-4">
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <RiskBadge level={active.level} label={active.badge} />
                <span className="font-mono text-label-sm text-light-outline dark:text-dark-outline tabular-nums">
                  Demo
                </span>
              </div>

              <div className="flex items-end justify-between gap-4">
                <p className="font-mono text-display-lg-mobile font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {active.metric}
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border-4 border-light-primary dark:border-dark-primary flex items-center justify-center font-mono text-label-sm font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {active.aqi}
                  </div>
                  <span className="font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    AQI Index
                  </span>
                </div>
              </div>

              <Link
                to="/alerts"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
              >
                <span>See plan</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>

            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Personal risk gauge
                </span>
                <span className="font-mono text-label-sm px-2.5 py-0.5 rounded-full bg-risk-high text-on-risk-high tabular-nums">
                  {active.gauge} / 100
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-risk-high transition-all duration-state-change"
                  style={{ width: `${active.gauge}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Data confidence
                </span>
                <span className="font-mono text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                  High (92%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                <div className="h-full w-11/12 rounded-full bg-light-primary dark:bg-dark-primary" />
              </div>
            </article>

            <LocationPrivacyCard />
          </aside>
        </div>

        <ContactList
          contacts={contacts}
          loading={loadingContacts}
          source={contactSource}
          cachedAt={cachedAt}
        />
      </main>

      <ManualAreaModal
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        currentLandmark={location?.landmark}
      />
    </div>
  );
}
