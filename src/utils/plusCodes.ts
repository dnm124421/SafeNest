/**
 * Open Location Code (Plus Codes) — offline encoder (adapted from RoadSOS, MIT License).
 * Algorithm by Google Open Location Code.
 */
const ALPHABET = '23456789CFGHJMPQRVWX';
const SEPARATOR = '+';
const SEPARATOR_POSITION = 8;
const ENCODING_BASE = 20;
const LATITUDE_MAX = 90;
const LONGITUDE_MAX = 180;
const PAIR_CODE_LENGTH = 10;
const GRID_CODE_LENGTH = 5;
const GRID_COLUMNS = 4;
const GRID_ROWS = 5;

const PAIR_PRECISION = ENCODING_BASE ** 3;
const FINAL_LAT_PRECISION = PAIR_PRECISION * GRID_ROWS ** GRID_CODE_LENGTH;
const FINAL_LON_PRECISION = PAIR_PRECISION * GRID_COLUMNS ** GRID_CODE_LENGTH;

function clipLatitude(lat: number): number {
  return Math.max(-90, Math.min(90, lat));
}

function normalizeLongitude(lon: number): number {
  let l = lon;
  while (l < -180) l += 360;
  while (l >= 180) l -= 360;
  return l;
}

export function encodePlusCode(lat: number, lon: number): string {
  if (typeof lat !== 'number' || typeof lon !== 'number' || !Number.isFinite(lat) || !Number.isFinite(lon)) {
    return '';
  }

  let latitude = clipLatitude(lat);
  const longitude = normalizeLongitude(lon);

  if (latitude === 90) {
    latitude = latitude - ENCODING_BASE ** -3 / GRID_ROWS ** GRID_CODE_LENGTH;
  }

  let latVal = Math.floor(Math.round((latitude + LATITUDE_MAX) * FINAL_LAT_PRECISION * 1e6) / 1e6);
  let lonVal = Math.floor(Math.round((longitude + LONGITUDE_MAX) * FINAL_LON_PRECISION * 1e6) / 1e6);

  latVal = Math.floor(latVal / GRID_ROWS ** GRID_CODE_LENGTH);
  lonVal = Math.floor(lonVal / GRID_COLUMNS ** GRID_CODE_LENGTH);

  let code = '';
  for (let i = 0; i < PAIR_CODE_LENGTH / 2; i++) {
    code = ALPHABET.charAt(lonVal % ENCODING_BASE) + code;
    code = ALPHABET.charAt(latVal % ENCODING_BASE) + code;
    latVal = Math.floor(latVal / ENCODING_BASE);
    lonVal = Math.floor(lonVal / ENCODING_BASE);
  }

  return code.slice(0, SEPARATOR_POSITION) + SEPARATOR + code.slice(SEPARATOR_POSITION);
}
