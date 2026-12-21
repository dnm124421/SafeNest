/**
 * Offline geo-keyed cache for nearby help & saved timestamps
 * (adapted from RoadSOS, MIT License).
 */
const CACHE_KEY_PREFIX = 'safenest_cache_';
const LAST_SYNC_KEY = 'safenest_last_sync';
const TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function locationKey(lat: number, lon: number): string {
  return `${CACHE_KEY_PREFIX}${lat.toFixed(2)}_${lon.toFixed(2)}`;
}

export function touchLastSync(): string {
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  try {
    localStorage.setItem(LAST_SYNC_KEY, JSON.stringify({ ts: Date.now(), label: now }));
  } catch {
    // ignore storage errors
  }
  return now;
}

export function getLastSyncLabel(): string | null {
  try {
    const raw = localStorage.getItem(LAST_SYNC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.ts) {
      return new Date(parsed.ts).toLocaleString([], {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    }
    return parsed?.label || null;
  } catch {
    return null;
  }
}

export interface CachedSearchPayload<T = unknown> {
  contacts: T[];
  cachedAt: string;
  _nearestKm?: number;
}

export function saveSearchResult<T>(lat: number, lon: number, contacts: T[]): string {
  const ts = Date.now();
  const label = new Date(ts).toLocaleString([], {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
  try {
    localStorage.setItem(locationKey(lat, lon), JSON.stringify({ contacts, timestamp: ts }));
    localStorage.setItem(LAST_SYNC_KEY, JSON.stringify({ ts, label }));
  } catch {
    // storage full
  }
  return label;
}

export function loadSearchResult<T>(lat: number, lon: number): CachedSearchPayload<T> | null {
  try {
    const raw = localStorage.getItem(locationKey(lat, lon));
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (Date.now() - entry.timestamp > TTL_MS) {
      localStorage.removeItem(locationKey(lat, lon));
      return null;
    }
    return {
      contacts: entry.contacts || [],
      cachedAt: new Date(entry.timestamp).toLocaleString([], {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  } catch {
    return null;
  }
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

export function loadNearestCached<T>(
  lat: number,
  lon: number,
  maxKm = 5
): CachedSearchPayload<T> | null {
  try {
    let best: { contacts: T[]; timestamp: number } | null = null;
    let bestKm = Infinity;
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(CACHE_KEY_PREFIX)) continue;
      const [cLatStr, cLonStr] = key.slice(CACHE_KEY_PREFIX.length).split('_');
      const cLat = parseFloat(cLatStr);
      const cLon = parseFloat(cLonStr);
      if (Number.isNaN(cLat) || Number.isNaN(cLon)) continue;
      const km = haversineKm(lat, lon, cLat, cLon);
      if (km > maxKm || km >= bestKm) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const entry = JSON.parse(raw);
      if (Date.now() - entry.timestamp > TTL_MS) {
        localStorage.removeItem(key);
        continue;
      }
      best = entry;
      bestKm = km;
    }
    if (!best) return null;
    return {
      contacts: best.contacts || [],
      cachedAt: new Date(best.timestamp).toLocaleString([], {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      }),
      _nearestKm: Number(bestKm.toFixed(1)),
    };
  } catch {
    return null;
  }
}
