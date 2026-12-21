/**
 * Local-only Emergency Medical ID (adapted from RoadSOS, MIT License).
 * Data lives strictly in device localStorage and is never sent to any server.
 */

const STORAGE_KEY = 'safenest_medical_id_v1';

export interface MedicalIdData {
  name: string;
  age: string;
  bloodType: string;
  allergies: string;
  conditions: string;
  medications: string;
  primaryContactName: string;
  primaryContactPhone: string;
  secondaryContactName: string;
  secondaryContactPhone: string;
  tertiaryContactName: string;
  tertiaryContactPhone: string;
  organDonor: boolean;
}

export const EMPTY_MEDICAL_ID: MedicalIdData = {
  name: '',
  age: '',
  bloodType: '',
  allergies: '',
  conditions: '',
  medications: '',
  primaryContactName: '',
  primaryContactPhone: '',
  secondaryContactName: '',
  secondaryContactPhone: '',
  tertiaryContactName: '',
  tertiaryContactPhone: '',
  organDonor: false,
};

export interface EmergencyContact {
  name: string;
  phone: string;
}

export function getMedicalId(): MedicalIdData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_MEDICAL_ID };
    return { ...EMPTY_MEDICAL_ID, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY_MEDICAL_ID };
  }
}

export function saveMedicalId(data: Partial<MedicalIdData>): boolean {
  try {
    const clean: Partial<MedicalIdData> = {};
    (Object.keys(EMPTY_MEDICAL_ID) as (keyof MedicalIdData)[]).forEach((k) => {
      if (k in data) {
        (clean as Record<string, unknown>)[k] = data[k];
      }
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...EMPTY_MEDICAL_ID, ...clean }));
    return true;
  } catch {
    return false;
  }
}

export function clearMedicalId(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function hasMedicalId(): boolean {
  const m = getMedicalId();
  return Boolean(
    m.name || m.bloodType || m.allergies || m.conditions || m.medications || m.primaryContactPhone
  );
}

export function getEmergencyContacts(): EmergencyContact[] {
  const m = getMedicalId();
  return [
    { name: m.primaryContactName, phone: m.primaryContactPhone },
    { name: m.secondaryContactName, phone: m.secondaryContactPhone },
    { name: m.tertiaryContactName, phone: m.tertiaryContactPhone },
  ].filter((c) => c.phone && c.phone.trim().length > 0);
}

export function buildSosSmsBody({
  lat,
  lon,
  plusCode,
  landmark,
}: {
  lat: number;
  lon: number;
  plusCode?: string;
  landmark?: string;
}): string {
  const m = getMedicalId();
  const lines: string[] = ['EMERGENCY — I need help (SafeNest SOS).'];
  if (m.name) lines.push(`Name: ${m.name}${m.age ? `, age ${m.age}` : ''}`);
  if (m.bloodType) lines.push(`Blood: ${m.bloodType}`);
  if (m.allergies) lines.push(`Allergies: ${m.allergies}`);
  if (m.conditions) lines.push(`Conditions: ${m.conditions}`);
  lines.push('');
  if (plusCode) lines.push(`Plus Code: ${plusCode}`);
  if (landmark) lines.push(`Area: ${landmark}`);
  lines.push(`Coords: ${lat.toFixed(5)}, ${lon.toFixed(5)}`);
  lines.push(`Map: https://maps.google.com/?q=${lat.toFixed(6)},${lon.toFixed(6)}`);
  return lines.join('\n');
}
