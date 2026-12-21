/**
 * Shared SOS SMS / WhatsApp dispatch builder (adapted from RoadSOS, MIT License).
 * No RoadSOS backend or tracking session calls.
 */
import { getEmergencyContacts, buildSosSmsBody, EmergencyContact } from './medicalId';
import { encodePlusCode } from './plusCodes';

function cleanPhone(raw: string): string {
  return (raw || '').replace(/[^\d+]/g, '');
}

export interface SosPerContactLink {
  name: string;
  waHref: string;
  smsHref: string;
}

export interface SosLinksBundle {
  contacts: EmergencyContact[];
  body: string;
  plusCode: string;
  primaryWaUrl: string;
  groupSmsHref: string;
  perContact: SosPerContactLink[];
}

export function buildSosLinks(
  location: { lat: number; lon: number; landmark?: string } | null
): SosLinksBundle | null {
  if (!location || typeof location.lat !== 'number' || typeof location.lon !== 'number') {
    return null;
  }

  const contacts = getEmergencyContacts();
  const plusCode = encodePlusCode(location.lat, location.lon);
  const body = buildSosSmsBody({
    lat: location.lat,
    lon: location.lon,
    plusCode,
    landmark: location.landmark,
  });
  const encoded = encodeURIComponent(body);

  if (contacts.length === 0) {
    return {
      contacts: [],
      body,
      plusCode,
      primaryWaUrl: `https://wa.me/?text=${encoded}`,
      groupSmsHref: `sms:?body=${encoded}`,
      perContact: [],
    };
  }

  const perContact: SosPerContactLink[] = contacts.map((c) => {
    const num = cleanPhone(c.phone).replace(/^\+/, '');
    return {
      name: c.name || c.phone,
      waHref: `https://wa.me/${num}?text=${encoded}`,
      smsHref: `sms:${cleanPhone(c.phone)}?body=${encoded}`,
    };
  });

  const allNums = contacts.map((c) => cleanPhone(c.phone)).filter(Boolean).join(',');

  return {
    contacts,
    body,
    plusCode,
    primaryWaUrl: perContact[0].waHref,
    groupSmsHref: `sms:${allNums}?body=${encoded}`,
    perContact,
  };
}
