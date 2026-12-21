/**
 * Bundled India emergency-facility directory (adapted from RoadSOS, MIT License).
 */
import facilities from '../data/bundled_facilities.json';

export interface EmergencyFacility {
  id: string;
  name: string;
  category: string;
  lat: number;
  lon: number;
  phone: string | null;
  country_code?: string;
  notes?: string;
  distance?: number;
  source?: string;
  unverified?: boolean;
}

const EARTH_KM = 6371.0;

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return EARTH_KM * 2 * Math.asin(Math.sqrt(a));
}

export function findNearestFromBundle(
  lat: number,
  lon: number,
  { maxKm = 80, farMaxKm = 600, limit = 30 } = {}
): EmergencyFacility[] {
  if (typeof lat !== 'number' || typeof lon !== 'number') return [];

  const allScored = (facilities as EmergencyFacility[])
    .map((f) => ({
      ...f,
      distance: Number(haversineKm(lat, lon, f.lat, f.lon).toFixed(2)),
      source: 'Bundled directory',
      unverified: !f.phone,
    }))
    .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));

  const close = allScored.filter((f) => (f.distance ?? 0) <= maxKm).slice(0, limit);
  if (close.length > 0) return close;

  return allScored
    .filter((f) => (f.distance ?? 0) <= farMaxKm)
    .slice(0, Math.min(limit, 10))
    .map((f) => ({ ...f, source: 'Bundled directory • regional' }));
}
