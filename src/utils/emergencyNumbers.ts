/**
 * Bundled offline emergency numbers (adapted from RoadSOS, MIT License).
 * Always available with zero network dependency.
 */
export interface EmergencyNumbersEntry {
  country: string;
  general: string;
  ambulance: string;
  fire: string;
  police: string;
  disaster?: string;
  highway?: string;
}

export const INDIA_EMERGENCY_NUMBERS: EmergencyNumbersEntry = {
  country: 'India',
  general: '112',
  ambulance: '108',
  fire: '101',
  police: '100',
  disaster: '1078',
  highway: '1033',
};

export function getEmergencyNumbers(countryCode = 'IN'): EmergencyNumbersEntry {
  // SafeNest serves India communities (Pune / Ward 4 and Indian wards)
  void countryCode;
  return INDIA_EMERGENCY_NUMBERS;
}
