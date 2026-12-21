/**
 * Client-side OpenStreetMap Overpass query & deduplication
 * (adapted from RoadSOS backend/services/overpass_service.py, MIT License).
 * Never calls RoadSOS backend. Falls back to offlineDB and bundled India facilities.
 */
import { EmergencyFacility, findNearestFromBundle, haversineKm } from './bundledFacilities';
import { loadNearestCached, loadSearchResult, saveSearchResult } from './offlineDB';

const OVERPASS_MIRRORS = [
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass-api.de/api/interpreter',
  'https://overpass.openstreetmap.fr/api/interpreter',
];

const DEDUP_RADIUS_KM = 0.05; // 50m

interface OverpassElement {
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

function classifyElement(tags: Record<string, string>): string | null {
  if (tags.amenity === 'hospital' || tags.healthcare === 'hospital' || tags.amenity === 'clinic') {
    return 'hospital';
  }
  if (tags.amenity === 'police') return 'police';
  if (tags.emergency === 'ambulance_station' || tags.amenity === 'ambulance_station') {
    return 'ambulance';
  }
  if (tags.amenity === 'fire_station') return 'fire';
  if (tags.amenity === 'shelter' || tags.social_facility === 'shelter') return 'shelter';
  return null;
}

function buildQuery(lat: number, lon: number, radiusM = 5000): string {
  const c = `${lat},${lon}`;
  return `[out:json][timeout:15];
(
  node["amenity"="hospital"](around:${radiusM},${c});
  way["amenity"="hospital"](around:${radiusM},${c});
  node["amenity"="clinic"](around:${radiusM},${c});
  node["amenity"="police"](around:${radiusM},${c});
  node["emergency"="ambulance_station"](around:${radiusM},${c});
  node["amenity"="fire_station"](around:${radiusM},${c});
  node["amenity"="shelter"](around:${radiusM},${c});
);
out center 40;`;
}

async function fetchMirror(mirror: string, query: string): Promise<OverpassElement[]> {
  const res = await fetch(mirror, {
    method: 'POST',
    body: `data=${encodeURIComponent(query)}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    signal: AbortSignal.timeout(9000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return Array.isArray(json?.elements) ? json.elements : [];
}

export interface NearbySearchResult {
  contacts: EmergencyFacility[];
  source: 'live' | 'cache' | 'bundled';
  cachedAt: string | null;
}

export async function fetchNearbyHelp(lat: number, lon: number): Promise<NearbySearchResult> {
  if (typeof navigator !== 'undefined' && navigator.onLine) {
    try {
      const query = buildQuery(lat, lon, 5000);
      const elements = await Promise.any(OVERPASS_MIRRORS.map((m) => fetchMirror(m, query)));

      const parsed: EmergencyFacility[] = [];
      for (const el of elements) {
        const elLat = el.lat ?? el.center?.lat;
        const elLon = el.lon ?? el.center?.lon;
        const tags = el.tags || {};
        const category = classifyElement(tags);
        if (elLat == null || elLon == null || !category || !tags.name) continue;

        const phone = tags.phone || tags['contact:phone'] || tags['emergency:phone'] || null;
        const dup = parsed.some(
          (p) => p.category === category && haversineKm(p.lat, p.lon, elLat, elLon) < DEDUP_RADIUS_KM
        );
        if (dup) continue;

        parsed.push({
          id: `osm-${el.id}`,
          name: tags.name,
          category,
          lat: elLat,
          lon: elLon,
          phone,
          distance: Number(haversineKm(lat, lon, elLat, elLon).toFixed(2)),
          source: 'OpenStreetMap',
          unverified: true,
        });
      }

      parsed.sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
      if (parsed.length > 0) {
        const cachedAt = saveSearchResult(lat, lon, parsed);
        return { contacts: parsed, source: 'live', cachedAt };
      }
    } catch {
      // Fall through to offline cache / bundled directory
    }
  }

  const exactCache = loadSearchResult<EmergencyFacility>(lat, lon);
  if (exactCache && exactCache.contacts.length > 0) {
    return { contacts: exactCache.contacts, source: 'cache', cachedAt: exactCache.cachedAt };
  }

  const nearCache = loadNearestCached<EmergencyFacility>(lat, lon, 5);
  if (nearCache && nearCache.contacts.length > 0) {
    return { contacts: nearCache.contacts, source: 'cache', cachedAt: nearCache.cachedAt };
  }

  return {
    contacts: findNearestFromBundle(lat, lon),
    source: 'bundled',
    cachedAt: null,
  };
}
