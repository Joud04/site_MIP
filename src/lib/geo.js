/**
 * Client-side region detection — no third-party geo-IP call.
 *
 * Trello [Site] 6HMOCBjN : « Géolocalisation à l'ouverture :
 *   France = tarifs TTC / Europe = HT / Hors Europe = HT »
 * Trello [Site] FANIwhqa : « Hors France : afficher le site directement en anglais »
 *
 * We derive the region from the browser's IANA time zone (and fall back to
 * `navigator.language`). This is deliberate: it needs no network request, no
 * external provider and no personal data leaves the browser, so it raises no
 * GDPR/consent issue. It is an approximation — a French user travelling abroad
 * is served the "eu"/"world" default — so the choice is always overridable by
 * the user and the override is persisted (see RegionContext).
 */

/** France (métropole + principaux DOM-TOM). */
const FR_ZONES = new Set([
  'Europe/Paris',
  'Europe/Monaco',
  'Indian/Reunion',
  'Indian/Mayotte',
  'Indian/Kerguelen',
  'America/Martinique',
  'America/Guadeloupe',
  'America/Cayenne',
  'America/Miquelon',
  'Pacific/Noumea',
  'Pacific/Tahiti',
  'Pacific/Marquesas',
  'Pacific/Gambier',
  'Pacific/Wallis',
])

/** EU / EEA / Switzerland — everything else in Europe is treated as "eu" too. */
const EU_ZONES = new Set([
  'Europe/Amsterdam', 'Europe/Andorra', 'Europe/Athens', 'Europe/Berlin',
  'Europe/Bratislava', 'Europe/Brussels', 'Europe/Bucharest', 'Europe/Budapest',
  'Europe/Copenhagen', 'Europe/Dublin', 'Europe/Gibraltar', 'Europe/Helsinki',
  'Europe/Lisbon', 'Europe/Ljubljana', 'Europe/Luxembourg', 'Europe/Madrid',
  'Europe/Malta', 'Europe/Oslo', 'Europe/Prague', 'Europe/Reykjavik',
  'Europe/Riga', 'Europe/Rome', 'Europe/San_Marino', 'Europe/Sofia',
  'Europe/Stockholm', 'Europe/Tallinn', 'Europe/Vaduz', 'Europe/Vatican',
  'Europe/Vienna', 'Europe/Vilnius', 'Europe/Warsaw', 'Europe/Zagreb',
  'Europe/Zurich', 'Atlantic/Canary', 'Atlantic/Azores', 'Atlantic/Madeira',
])

export const REGIONS = { FR: 'fr', EU: 'eu', WORLD: 'world' }

function timeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

function languageTags() {
  if (typeof navigator === 'undefined') return []
  return navigator.languages?.length ? navigator.languages : [navigator.language].filter(Boolean)
}

/** @returns {'fr'|'eu'|'world'} */
export function detectRegion() {
  if (typeof window === 'undefined') return REGIONS.FR

  const tz = timeZone()
  if (FR_ZONES.has(tz)) return REGIONS.FR
  if (EU_ZONES.has(tz)) return REGIONS.EU

  // No usable time zone: fall back on the declared locale.
  const tags = languageTags().map((l) => l.toLowerCase())
  if (tags.some((l) => l === 'fr-fr' || l === 'fr')) return REGIONS.FR
  if (tz.startsWith('Europe/')) return REGIONS.EU

  return REGIONS.WORLD
}

/**
 * Initial UI language for a first-time visitor.
 * France → French, everywhere else → English (ticket FANIwhqa), except that a
 * Spanish-speaking browser gets Spanish since the dictionary supports it.
 */
export function detectLanguage(region = detectRegion()) {
  if (region === REGIONS.FR) return 'fr'
  const tags = languageTags().map((l) => l.toLowerCase())
  if (tags.some((l) => l.startsWith('es'))) return 'es'
  if (tags.some((l) => l.startsWith('fr'))) return 'fr'
  return 'en'
}

/** France is the only region billed VAT-inclusive on the showcase site. */
export function defaultVatMode(region = detectRegion()) {
  return region === REGIONS.FR ? 'ttc' : 'ht'
}
