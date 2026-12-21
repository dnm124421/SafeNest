import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
    icon: string;
    level: RiskLevel;
    badge: string;
    metric: string;
    aqi: string;
    gauge: number;
    zoneColor: string;
    zoneCx: number;
    zoneCy: number;
  }
> = {
  heat: {
    label: 'Heat',
    icon: 'thermostat',
    level: 'high',
    badge: 'High heat',
    metric: '42°C',
    aqi: '65%',
    gauge: 78,
    zoneColor: '#C2410C',
    zoneCx: 510,
    zoneCy: 220,
  },
  flood: {
    label: 'Flood',
    icon: 'flood',
    level: 'caution',
    badge: 'Caution • Rain',
    metric: '38 mm',
    aqi: '52%',
    gauge: 58,
    zoneColor: '#FACC15',
    zoneCx: 280,
    zoneCy: 350,
  },
  air: {
    label: 'Air quality',
    icon: 'air',
    level: 'caution',
    badge: 'Moderate AQI',
    metric: '64 AQI',
    aqi: '64%',
    gauge: 48,
    zoneColor: '#FACC15',
    zoneCx: 410,
    zoneCy: 190,
  },
  water: {
    label: 'Water',
    icon: 'water_drop',
    level: 'safe',
    badge: 'Safe • Supply',
    metric: '92%',
    aqi: '40%',
    gauge: 22,
    zoneColor: '#15803D',
    zoneCx: 310,
    zoneCy: 275,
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
  const notFound = search.trim().length > 0 && !'pune ward 4 lokmanya riverbank nala'.includes(search.trim().toLowerCase());

  return (
    <div>
      {/* Thin Header Banner */}
      <section className="relative h-28 md:h-36 overflow-hidden border-b border-light-outline-variant dark:border-dark-outline-variant">
        <img
          src="/images/dashboard_map_desktop/embedded_1.png"
          width={1476}
          height={260}
          alt="Illustrated hills and sky horizon"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dusk-deep/90 via-dusk-mid/80 to-dusk-deep/65" />
        <div className="relative z-10 max-w-7xl mx-auto h-full px-page-margin md:px-page-margin-desktop flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-white" />
              <span className="font-label text-label-sm uppercase tracking-eyebrow text-white/90">
                LIVE RISK MAP
              </span>
            </div>
            <h1 className="font-display text-headline-lg-mobile md:text-headline-lg font-extrabold text-white leading-tight">
              Your area. <span className="font-serif italic text-dark-primary">Right now.</span>
            </h1>
          </div>

          <div
            role="group"
            aria-label="Forecast range"
            className="hidden md:flex bg-light-surface/95 dark:bg-dark-surface/95 p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant items-center gap-1"
          >
            {RANGES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`min-h-[44px] px-4 rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change ${
                  range === r
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-page-margin md:px-page-margin-desktop py-gutter-md md:py-gutter-lg flex flex-col gap-gutter-md md:gap-gutter-lg">
        {/* Mobile Segmented Control */}
        <div
          role="group"
          aria-label="Forecast range mobile"
          className="md:hidden bg-light-surface dark:bg-dark-surface p-1 rounded-full border border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-4 gap-1"
        >
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`min-h-[44px] rounded-full font-label text-label-sm cursor-pointer transition-colors duration-state-change ${
                range === r
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Search Bar + Filter Chips */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex-1 min-w-[240px] max-w-md bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-4 py-1 flex items-center gap-2">
            <span className="material-symbols-outlined text-light-outline dark:text-dark-outline" aria-hidden="true">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ward, street, or landmark..."
              aria-label="Search map location"
              className="flex-1 min-h-[44px] border-0 bg-transparent font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline dark:placeholder:text-dark-outline focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="text-light-outline hover:text-light-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-gutter-xs overflow-x-auto pb-1">
            {(Object.keys(LAYER_DATA) as HazardLayer[]).map((key) => {
              const item = LAYER_DATA[key];
              const pressed = layer === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setLayer(key)}
                  className={`inline-flex items-center gap-1.5 min-h-[48px] px-gutter-md py-2 rounded-full font-label text-label-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ${
                    pressed
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 65% Map / 35% Panel Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          <section className="lg:col-span-8 flex flex-col gap-gutter-md">
            {notFound ? (
              <div className="bg-light-surface dark:bg-dark-surface border border-dashed border-light-outline dark:border-dark-outline rounded-2xl p-gutter-xl flex flex-col items-center text-center gap-3 min-h-[320px] justify-center">
                <img
                  src="/images/dashboard_map_desktop/image_2.png"
                  width={180}
                  height={135}
                  alt="Saathi holding a magnifying glass over a map"
                  className="w-40 h-auto rounded-lg object-contain"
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
                  className="min-h-[48px] px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer"
                >
                  Reset map
                </button>
              </div>
            ) : (
              <div className="relative bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl h-[300px] md:h-[540px] overflow-hidden shadow-sm">
                <RealMap
                  lat={mapLat}
                  lon={mapLon}
                  contacts={contacts}
                  onMapTap={(tapLat, tapLon) =>
                    setManualArea(tapLat, tapLon, `${tapLat.toFixed(4)}, ${tapLon.toFixed(4)}`)
                  }
                />

                {/* Frosted Status Pill */}
                <button
                  type="button"
                  onClick={() => setManualOpen(true)}
                  className="absolute top-3 left-12 md:top-4 md:left-12 z-[400] bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-full px-3 md:px-4 py-1.5 md:py-2 flex items-center gap-gutter-sm shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-label-lg text-light-primary dark:text-dark-primary" aria-hidden="true">
                    location_on
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {location?.landmark || (source === 'gps' ? 'Live GPS' : 'Pune Ward 4')} • {range} • Demo
                  </span>
                </button>

                {/* Legend */}
                <div className="absolute bottom-3 left-3 right-3 md:right-auto md:bottom-4 md:left-4 z-[400] bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant rounded-lg px-3 md:px-4 py-2 flex items-center justify-between md:justify-start gap-3 md:gap-gutter-lg shadow-sm">
                  <span className="inline-flex items-center gap-1 font-label text-label-sm md:text-label-md text-light-on-surface dark:text-dark-on-surface">
                    <span className="material-symbols-outlined text-label-md md:text-label-lg text-risk-safe" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Safe</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm md:text-label-md text-light-on-surface dark:text-dark-on-surface">
                    <span className="material-symbols-outlined text-label-md md:text-label-lg text-risk-caution" aria-hidden="true">
                      info
                    </span>
                    <span>Caution</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm md:text-label-md text-light-on-surface dark:text-dark-on-surface">
                    <span className="material-symbols-outlined text-label-md md:text-label-lg text-risk-high" aria-hidden="true">
                      warning
                    </span>
                    <span>High</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-label text-label-sm md:text-label-md text-light-on-surface dark:text-dark-on-surface">
                    <span className="material-symbols-outlined text-label-md md:text-label-lg text-risk-severe" aria-hidden="true">
                      report
                    </span>
                    <span>Severe</span>
                  </span>
                </div>
              </div>
            )}

            {/* Empty States Reference Strip */}
            <div className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex items-center gap-gutter-md">
                <img
                  src="/images/dashboard_map_desktop/image_1.png"
                  width={80}
                  height={80}
                  loading="lazy"
                  alt="Illustration of an empty sensor outline at dusk"
                  className="w-20 h-20 rounded-lg object-cover shrink-0"
                />
                <div>
                  <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Empty sensor state
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No sensor data for this ward right now.
                  </p>
                </div>
              </article>
              <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex items-center gap-gutter-md">
                <img
                  src="/images/dashboard_map_desktop/image_2.png"
                  width={80}
                  height={80}
                  loading="lazy"
                  alt="Saathi holding a magnifying glass over a map"
                  className="w-20 h-20 rounded-lg object-cover shrink-0"
                />
                <div>
                  <p className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    Place not found
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    We couldn&apos;t find that place. Try a ward or landmark.
                  </p>
                </div>
              </article>
            </div>
          </section>

          {/* Right 35% Panel (SAFETY EXCEPTION: instant values, zero animation) */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-2xl p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <RiskBadge level={active.level} label={active.badge} />
                <span className="font-mono text-mono-md text-light-outline dark:text-dark-outline tabular-nums">
                  Demo
                </span>
              </div>

              <div className="flex items-end justify-between gap-gutter-md">
                <p className="font-mono text-display-lg-mobile font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {active.metric}
                </p>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border-4 border-light-primary dark:border-dark-primary flex items-center justify-center font-mono text-label-md font-bold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {active.aqi}
                  </div>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    AQI Index
                  </span>
                </div>
              </div>

              <Link
                to="/alerts"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-lg py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
              >
                <span>See plan</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  north_east
                </span>
              </Link>
            </article>

            {/* Personal Risk Gauge + Confidence Bar */}
            <article className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Personal risk gauge
                </span>
                <span className="font-mono text-mono-md px-2.5 py-0.5 rounded-full bg-risk-high text-on-risk-high tabular-nums">
                  {active.gauge} / 100
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                <div
                  className="h-full rounded-full bg-risk-high transition-all duration-state-change"
                  style={{ width: `${active.gauge}%` }}
                />
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Data confidence
                </span>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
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

        {/* Nearby Help Directory (Live Overpass / Cached / Bundled India) */}
        <ContactList
          contacts={contacts}
          loading={loadingContacts}
          source={contactSource}
          cachedAt={cachedAt}
        />

        {/* Thin Helpline Band */}
        <section className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-gutter-md flex items-center justify-between gap-gutter-md flex-wrap">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Emergency helplines (India)
          </span>
          <div className="flex items-center gap-gutter-lg font-mono text-title-md font-bold tabular-nums">
            <a href="tel:112" className="px-2.5 py-0.5 rounded-md bg-risk-severe text-on-risk-severe">
              112
            </a>
            <a href="tel:108" className="text-light-primary dark:text-dark-primary">
              108
            </a>
            <a href="tel:101" className="px-2.5 py-0.5 rounded-md bg-risk-high text-on-risk-high">
              101
            </a>
            <a href="tel:1078" className="text-light-primary dark:text-dark-primary">
              1078
            </a>
          </div>
        </section>
      </main>
      <ManualAreaModal
        open={manualOpen}
        onClose={() => setManualOpen(false)}
        currentLandmark={location?.landmark}
      />
    </div>
  );
}
