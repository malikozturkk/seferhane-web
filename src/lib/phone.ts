// Copy of seferhane-fe/src/shared/lib/phone.ts (the panel and API share that file) — keep in step when it changes.
/**
 * Phone numbers: one stored form (E.164, `+905321234567`) and one shown form
 * (`+90 532 123 45 67`). Shared by the panel (input, display) and the API
 * (validation, normalisation, exports) — `seferhane-api` copies it as
 * `contracts/phone.ts` (`npm run contracts:sync`).
 *
 * `mask` lays out the national significant number (`#` = digit); `min`/`max`
 * are its allowed lengths. Countries are those a Turkish carrier works with.
 */
export interface PhoneCountry {
  iso: string
  name: string
  dial: string
  mask: string
  min: number
  max: number
  /** The leading 0 is part of the number (Italy), not a trunk prefix to drop. */
  keepZero?: boolean
}

export const PHONE_COUNTRIES: readonly PhoneCountry[] = [
  { iso: "TR", name: "Türkiye", dial: "90", mask: "### ### ## ##", min: 10, max: 10 },
  { iso: "DE", name: "Almanya", dial: "49", mask: "#### #######", min: 10, max: 11 },
  { iso: "NL", name: "Hollanda", dial: "31", mask: "# ## ## ## ##", min: 9, max: 9 },
  { iso: "BE", name: "Belçika", dial: "32", mask: "### ## ## ##", min: 8, max: 9 },
  { iso: "FR", name: "Fransa", dial: "33", mask: "# ## ## ## ##", min: 9, max: 9 },
  { iso: "IT", name: "İtalya", dial: "39", mask: "### ### ####", min: 9, max: 11, keepZero: true },
  { iso: "ES", name: "İspanya", dial: "34", mask: "### ### ###", min: 9, max: 9 },
  { iso: "PT", name: "Portekiz", dial: "351", mask: "### ### ###", min: 9, max: 9 },
  { iso: "GB", name: "Birleşik Krallık", dial: "44", mask: "#### ######", min: 10, max: 10 },
  { iso: "IE", name: "İrlanda", dial: "353", mask: "## ### ####", min: 9, max: 9 },
  { iso: "AT", name: "Avusturya", dial: "43", mask: "### #######", min: 9, max: 12 },
  { iso: "CH", name: "İsviçre", dial: "41", mask: "## ### ## ##", min: 9, max: 9 },
  { iso: "LU", name: "Lüksemburg", dial: "352", mask: "### ### ###", min: 8, max: 9 },
  { iso: "DK", name: "Danimarka", dial: "45", mask: "## ## ## ##", min: 8, max: 8 },
  { iso: "SE", name: "İsveç", dial: "46", mask: "## ### ## ##", min: 9, max: 9 },
  { iso: "NO", name: "Norveç", dial: "47", mask: "### ## ###", min: 8, max: 8 },
  { iso: "FI", name: "Finlandiya", dial: "358", mask: "## ### ####", min: 9, max: 10 },
  { iso: "PL", name: "Polonya", dial: "48", mask: "### ### ###", min: 9, max: 9 },
  { iso: "CZ", name: "Çekya", dial: "420", mask: "### ### ###", min: 9, max: 9 },
  { iso: "SK", name: "Slovakya", dial: "421", mask: "### ### ###", min: 9, max: 9 },
  { iso: "HU", name: "Macaristan", dial: "36", mask: "## ### ####", min: 8, max: 9 },
  { iso: "SI", name: "Slovenya", dial: "386", mask: "## ### ###", min: 8, max: 8 },
  { iso: "HR", name: "Hırvatistan", dial: "385", mask: "## ### ####", min: 8, max: 9 },
  { iso: "RS", name: "Sırbistan", dial: "381", mask: "## ### ####", min: 8, max: 9 },
  { iso: "BA", name: "Bosna-Hersek", dial: "387", mask: "## ### ###", min: 8, max: 8 },
  { iso: "ME", name: "Karadağ", dial: "382", mask: "## ### ###", min: 8, max: 8 },
  { iso: "MK", name: "Kuzey Makedonya", dial: "389", mask: "## ### ###", min: 8, max: 8 },
  { iso: "AL", name: "Arnavutluk", dial: "355", mask: "## ### ####", min: 8, max: 9 },
  { iso: "XK", name: "Kosova", dial: "383", mask: "## ### ###", min: 8, max: 8 },
  { iso: "GR", name: "Yunanistan", dial: "30", mask: "### ### ####", min: 10, max: 10 },
  { iso: "BG", name: "Bulgaristan", dial: "359", mask: "### ### ###", min: 8, max: 9 },
  { iso: "RO", name: "Romanya", dial: "40", mask: "### ### ###", min: 9, max: 9 },
  { iso: "MD", name: "Moldova", dial: "373", mask: "### ## ###", min: 8, max: 8 },
  { iso: "UA", name: "Ukrayna", dial: "380", mask: "## ### ## ##", min: 9, max: 9 },
  { iso: "LT", name: "Litvanya", dial: "370", mask: "### #####", min: 8, max: 8 },
  { iso: "LV", name: "Letonya", dial: "371", mask: "## ### ###", min: 8, max: 8 },
  { iso: "EE", name: "Estonya", dial: "372", mask: "#### ####", min: 7, max: 8 },
  { iso: "RU", name: "Rusya", dial: "7", mask: "### ###-##-##", min: 10, max: 10 },
  { iso: "BY", name: "Belarus", dial: "375", mask: "## ###-##-##", min: 9, max: 9 },
  { iso: "GE", name: "Gürcistan", dial: "995", mask: "### ## ## ##", min: 9, max: 9 },
  { iso: "AZ", name: "Azerbaycan", dial: "994", mask: "## ### ## ##", min: 9, max: 9 },
  { iso: "AM", name: "Ermenistan", dial: "374", mask: "## ### ###", min: 8, max: 8 },
  { iso: "KZ", name: "Kazakistan", dial: "7", mask: "### ###-##-##", min: 10, max: 10 },
  { iso: "UZ", name: "Özbekistan", dial: "998", mask: "## ### ## ##", min: 9, max: 9 },
  { iso: "TM", name: "Türkmenistan", dial: "993", mask: "## ## ## ##", min: 8, max: 8 },
  { iso: "KG", name: "Kırgızistan", dial: "996", mask: "### ### ###", min: 9, max: 9 },
  { iso: "TJ", name: "Tacikistan", dial: "992", mask: "## ### ####", min: 9, max: 9 },
  { iso: "IR", name: "İran", dial: "98", mask: "### ### ####", min: 10, max: 10 },
  { iso: "IQ", name: "Irak", dial: "964", mask: "### ### ####", min: 10, max: 10 },
  { iso: "SY", name: "Suriye", dial: "963", mask: "### ### ###", min: 9, max: 9 },
  { iso: "LB", name: "Lübnan", dial: "961", mask: "## ### ###", min: 7, max: 8 },
  { iso: "JO", name: "Ürdün", dial: "962", mask: "# #### ####", min: 9, max: 9 },
  { iso: "IL", name: "İsrail", dial: "972", mask: "## ### ####", min: 9, max: 9 },
  { iso: "EG", name: "Mısır", dial: "20", mask: "### ### ####", min: 10, max: 10 },
  { iso: "SA", name: "Suudi Arabistan", dial: "966", mask: "## ### ####", min: 9, max: 9 },
  { iso: "AE", name: "Birleşik Arap Emirlikleri", dial: "971", mask: "## ### ####", min: 9, max: 9 },
  { iso: "QA", name: "Katar", dial: "974", mask: "#### ####", min: 8, max: 8 },
  { iso: "KW", name: "Kuveyt", dial: "965", mask: "#### ####", min: 8, max: 8 },
  { iso: "BH", name: "Bahreyn", dial: "973", mask: "#### ####", min: 8, max: 8 },
  { iso: "OM", name: "Umman", dial: "968", mask: "#### ####", min: 8, max: 8 },
  { iso: "CY", name: "Kıbrıs", dial: "357", mask: "## ######", min: 8, max: 8 },
  { iso: "MT", name: "Malta", dial: "356", mask: "#### ####", min: 8, max: 8 },
  { iso: "US", name: "ABD", dial: "1", mask: "(###) ###-####", min: 10, max: 10 },
  { iso: "CA", name: "Kanada", dial: "1", mask: "(###) ###-####", min: 10, max: 10 },
  { iso: "CN", name: "Çin", dial: "86", mask: "### #### ####", min: 11, max: 11 },
]

export const DEFAULT_PHONE_COUNTRY = "TR"

/** Countries sharing a dial code: the one assumed when only the number is known. */
const PREFERRED: Record<string, string> = { "1": "US", "7": "RU" }

export const phoneCountry = (iso: string) => PHONE_COUNTRIES.find((c) => c.iso === iso)

/** Flag emoji from the ISO code (regional indicator letters). */
export const phoneFlag = (iso: string) => String.fromCodePoint(...[...iso.toUpperCase()].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65))

const digitsOf = (value: string) => value.replace(/\D/g, "")

/** Lays `digits` (national number) into the country's mask; extra digits go after it. */
export function formatNational(digits: string, country: PhoneCountry): string {
  let out = ""
  let i = 0
  for (const ch of country.mask) {
    if (i >= digits.length) break
    if (ch === "#") out += digits[i++]
    else out += ch
  }
  if (i < digits.length) out += (out ? " " : "") + digits.slice(i)
  return out.trim().replace(/[\s(-]+$/, "")
}

/** Drops a trunk 0 the person typed out of habit (0532… → 532…). */
export const nationalDigits = (value: string, country: PhoneCountry) => {
  const digits = digitsOf(value)
  return country.keepZero ? digits : digits.replace(/^0+/, "")
}

/** The country whose dial code starts `digits` (international, no +): longest code first. */
function countryOfInternational(digits: string, hint?: string): PhoneCountry | undefined {
  const matches = PHONE_COUNTRIES.filter((c) => digits.startsWith(c.dial))
  if (!matches.length) return undefined
  const longest = Math.max(...matches.map((c) => c.dial.length))
  const best = matches.filter((c) => c.dial.length === longest)
  return best.find((c) => c.iso === hint) ?? best.find((c) => c.iso === PREFERRED[c.dial]) ?? best[0]
}

export interface ParsedPhone {
  country: PhoneCountry
  /** National significant number, digits only. */
  national: string
  /** `+905321234567` when the length fits the country, otherwise undefined. */
  e164?: string
}

/**
 * Reads what a person typed or what is stored: `+90 532 …`, `0090 532 …`,
 * `0532 …` or `532 …` (the last two in `fallbackIso`'s numbering).
 */
export function parsePhone(input: string | null | undefined, fallbackIso = DEFAULT_PHONE_COUNTRY): ParsedPhone | undefined {
  const raw = (input ?? "").trim()
  if (!raw) return undefined
  const fallback = phoneCountry(fallbackIso) ?? (PHONE_COUNTRIES[0] as PhoneCountry)
  let country = fallback
  let national: string
  const digits = digitsOf(raw)
  const international = raw.startsWith("+") ? digits : digits.startsWith("00") ? digits.slice(2) : undefined
  if (international !== undefined) {
    const found = countryOfInternational(international, fallbackIso)
    if (!found) return undefined
    country = found
    national = international.slice(found.dial.length)
    if (!found.keepZero) national = national.replace(/^0+/, "")
  } else {
    national = nationalDigits(raw, fallback)
  }
  const valid = national.length >= country.min && national.length <= country.max
  return { country, national, e164: valid ? `+${country.dial}${national}` : undefined }
}

/** Stored form, or undefined when the number is incomplete or unknown. */
export const toE164 = (input: string | null | undefined, fallbackIso?: string) => parsePhone(input, fallbackIso)?.e164

/** `+90 532 123 45 67`; anything that does not parse is shown as it is. */
export function formatPhone(value: string | null | undefined): string {
  if (!value) return ""
  const parsed = parsePhone(value)
  if (!parsed?.e164) return value
  return `+${parsed.country.dial} ${formatNational(parsed.national, parsed.country)}`
}

/** `tel:` link target. */
export const phoneHref = (value: string) => `tel:${toE164(value) ?? digitsOf(value)}`
