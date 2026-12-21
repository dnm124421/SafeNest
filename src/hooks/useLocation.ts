import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Location hook (adapted from RoadSOS, MIT License).
 * Crash & motion detection removed; supports manual area fallback when GPS is denied.
 */

export interface GeoLocation {
  lat: number;
  lon: number;
  accuracy?: number;
  landmark?: string;
}

export type LocationSource =
  | 'detecting'
  | 'gps'
  | 'gps_low'
  | 'manual'
  | 'denied'
  | 'unavailable';

const MANUAL_LOC_KEY = 'safenest:manual-location';
const MANUAL_LOC_EVENT = 'safenest:manual-location';
const GPS_REFRESH_EVENT = 'safenest:gps-refresh';
const ACCURACY_WARN_M = 500;

export function setManualLocation(lat: number, lon: number, landmark: string): GeoLocation {
  const manualLoc: GeoLocation = { lat, lon, landmark };
  try {
    localStorage.setItem(MANUAL_LOC_KEY, JSON.stringify(manualLoc));
  } catch {
    // storage full or disabled
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MANUAL_LOC_EVENT, { detail: manualLoc }));
  }
  return manualLoc;
}

export function clearManualLocation(): void {
  try {
    localStorage.removeItem(MANUAL_LOC_KEY);
  } catch {
    // silent
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MANUAL_LOC_EVENT, { detail: null }));
  }
}

export function refreshGpsLocation(): Promise<GeoLocation | null> {
  clearManualLocation();
  return new Promise((resolve) => {
    if (typeof window === 'undefined') return resolve(null);
    window.dispatchEvent(new CustomEvent(GPS_REFRESH_EVENT, { detail: { resolve } }));
    setTimeout(() => resolve(null), 10_000);
  });
}

function readStoredManual(): GeoLocation | null {
  try {
    const raw = localStorage.getItem(MANUAL_LOC_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.lat === 'number' && typeof parsed?.lon === 'number') {
      return parsed;
    }
  } catch {
    // ignore
  }
  return null;
}

export function useLocation() {
  const [manualLocation, setManualState] = useState<GeoLocation | null>(() => readStoredManual());
  const [gpsLocation, setGpsLocation] = useState<GeoLocation | null>(null);
  const [source, setSource] = useState<LocationSource>(() =>
    readStoredManual() ? 'manual' : 'detecting'
  );
  const [error, setError] = useState<string | null>(null);
  const watchIdRef = useRef<number | null>(null);

  const startWatch = useCallback(() => {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      setSource('unavailable');
      setError('Geolocation is not supported by your browser. Enter your area manually.');
      return;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const next: GeoLocation = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        };
        setGpsLocation(next);
        setError(null);
        setSource((prev) =>
          prev === 'manual' ? 'manual' : pos.coords.accuracy > ACCURACY_WARN_M ? 'gps_low' : 'gps'
        );
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setSource((prev) => (prev === 'manual' ? 'manual' : 'denied'));
          setError('Location permission denied. Choose or enter your area manually.');
        } else {
          setSource((prev) => (prev === 'manual' ? 'manual' : 'unavailable'));
          setError('Unable to get GPS signal right now. Enter your area manually.');
        }
      },
      { enableHighAccuracy: true, timeout: 15_000, maximumAge: 30_000 }
    );
  }, []);

  useEffect(() => {
    startWatch();
    return () => {
      if (watchIdRef.current !== null && typeof navigator !== 'undefined' && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, [startWatch]);

  useEffect(() => {
    const onManual = (e: Event) => {
      const detail = (e as CustomEvent<GeoLocation | null>).detail;
      setManualState(detail);
      if (detail) {
        setSource('manual');
        setError(null);
      } else {
        setSource(gpsLocation ? 'gps' : 'detecting');
      }
    };

    const onRefresh = (e: Event) => {
      const { resolve } = (e as CustomEvent<{ resolve: (loc: GeoLocation | null) => void }>).detail;
      if (!('geolocation' in navigator)) {
        resolve(null);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const next: GeoLocation = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            accuracy: pos.coords.accuracy,
          };
          setGpsLocation(next);
          setSource(pos.coords.accuracy > ACCURACY_WARN_M ? 'gps_low' : 'gps');
          setError(null);
          resolve(next);
        },
        () => {
          setSource('denied');
          setError('Location permission denied. Choose or enter your area manually.');
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10_000, maximumAge: 0 }
      );
    };

    window.addEventListener(MANUAL_LOC_EVENT, onManual);
    window.addEventListener(GPS_REFRESH_EVENT, onRefresh);
    return () => {
      window.removeEventListener(MANUAL_LOC_EVENT, onManual);
      window.removeEventListener(GPS_REFRESH_EVENT, onRefresh);
    };
  }, [gpsLocation]);

  const activeLocation = manualLocation || gpsLocation;

  return {
    location: activeLocation,
    gpsLocation,
    manualLocation,
    source,
    error,
    permissionDenied: source === 'denied',
    setManualArea: setManualLocation,
    clearManualArea: clearManualLocation,
    refreshGps: refreshGpsLocation,
  };
}
