import { LOCATIONS } from './seo-data.js';

const NON_CITY_LOCATION_IDS = new Set([
  'online',
  'remote',
  'near-me',
  'other',
  'usa',
  'uk',
  'india',
  'europe',
  'canada',
  'asia',
  'australia',
  'brazil',
]);

// ICU 'short' emits GMT+offset for several Asian/Middle-East zones; map standard abbreviations cleanly.
const KNOWN_TZ_ABBR = {
  'Asia/Kolkata': 'IST',
  'Asia/Calcutta': 'IST',
  'Asia/Singapore': 'SGT',
  'Asia/Dubai': 'GST',
  'Asia/Tokyo': 'JST',
  'Asia/Bangkok': 'ICT',
  'Asia/Manila': 'PHT',
  'Asia/Seoul': 'KST',
  'Asia/Shanghai': 'CST',
  'Asia/Hong_Kong': 'HKT',
};

/**
 * Formats an IANA timezone string (or short label) as e.g. "IST (UTC+5:30)" or "EST (UTC-5)".
 * Returns empty string if no timezone is set.
 */
export function formatTimezoneLabel(timezone, date = new Date()) {
  const raw = typeof timezone === 'string' ? timezone.trim() : '';
  if (!raw) return '';
  if (raw.toUpperCase() === 'UTC') return 'UTC';

  try {
    const shortParts = new Intl.DateTimeFormat('en-US', {
      timeZone: raw,
      timeZoneName: 'short',
    }).formatToParts(date);
    const offsetParts = new Intl.DateTimeFormat('en-US', {
      timeZone: raw,
      timeZoneName: 'shortOffset',
    }).formatToParts(date);

    const rawShort = shortParts.find((p) => p.type === 'timeZoneName')?.value || '';
    const rawOffset = offsetParts.find((p) => p.type === 'timeZoneName')?.value || '';

    const normalizedOffset = rawOffset === 'GMT' ? 'UTC' : rawOffset.replace(/^GMT/, 'UTC');
    const cleanShort =
      KNOWN_TZ_ABBR[raw] ||
      (/^[A-Za-z]{2,5}$/.test(rawShort) ? rawShort : '');

    if (cleanShort && normalizedOffset && cleanShort !== normalizedOffset) {
      return `${cleanShort} (${normalizedOffset})`;
    }
    return cleanShort || normalizedOffset || raw;
  } catch {
    return raw;
  }
}

/**
 * Returns true if locationId corresponds to a specific real city (not online/remote/country/region).
 */
export function isRealCityLocationId(locationId) {
  const id = typeof locationId === 'string' ? locationId.trim().toLowerCase() : '';
  if (!id || NON_CITY_LOCATION_IDS.has(id)) return false;
  return true;
}

/**
 * Computes the location display label for an expert card in MatchedExpertsSection:
 * - Shows requested city name (e.g. "London") ONLY if requestedLocationId is a real city served by the expert.
 * - Otherwise shows "Remote • <timezone label>" (or "Remote" if no timezone is set).
 */
export function formatCardLocationLabel(expert, requestedLocationId) {
  const reqId = typeof requestedLocationId === 'string' ? requestedLocationId.trim().toLowerCase() : '';
  if (isRealCityLocationId(reqId) && expert) {
    const locationsList = Array.isArray(expert.locations) ? expert.locations : [];
    const primaryLoc = expert.location;
    const locationIds = Array.isArray(expert.locationIds) ? expert.locationIds : [];

    const servedFromArray = locationsList.find((l) => l?.id === reqId);
    const servedAsPrimary = primaryLoc?.id === reqId ? primaryLoc : null;
    const servedById = locationIds.includes(reqId);

    if (servedFromArray || servedAsPrimary || servedById) {
      const cityName =
        servedFromArray?.name ||
        servedAsPrimary?.name ||
        LOCATIONS.find((l) => l.id === reqId)?.name ||
        reqId;
      return cityName;
    }
  }

  const tzLabel = formatTimezoneLabel(expert?.timezone);
  return tzLabel ? `Remote • ${tzLabel}` : 'Remote';
}

/**
 * Computes the country + timezone summary line for /experts/[slug] profile pages (no city).
 */
export function formatProfileLocationLine(profile) {
  const rawCountry = typeof profile?.location?.country === 'string' ? profile.location.country.trim() : '';
  const country = rawCountry && rawCountry !== 'Global' && rawCountry !== 'Local' ? rawCountry : 'Remote';
  const tzLabel = formatTimezoneLabel(profile?.timezone);
  return tzLabel ? `${country} • ${tzLabel}` : country;
}
