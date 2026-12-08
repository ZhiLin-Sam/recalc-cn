/**
 * Locale types, persistence, and browser preference detection for the
 * bilingual UI.
 *
 * The app ships two locales: Simplified Chinese (`zh-CN`, the default) and the
 * upstream English copy (`en`). Pages are prerendered in Chinese; a visitor who
 * picks English is remembered in a `recalc-locale` cookie (or may force it for
 * a single visit with `?lng=en`), and the client applies that preference after
 * hydration.
 */
export const SUPPORTED_LOCALES = ['zh-CN', 'en'] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'zh-CN';

export const LOCALE_COOKIE = 'recalc-locale';

/** One year, in seconds. */
const COOKIE_MAX_AGE = 31_536_000;

export function parseLocale(
  value: string | null | undefined,
): Locale | undefined {
  if (value === null || value === undefined) {
    return undefined;
  }
  const normalized = value.trim().toLowerCase();
  return SUPPORTED_LOCALES.find(
    (locale) => locale.toLowerCase() === normalized,
  );
}

/** The locale a language toggle switches to. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'zh-CN' ? 'en' : 'zh-CN';
}

function readCookie(
  cookieHeader: string | null,
  name: string,
): string | undefined {
  if (cookieHeader === null) {
    return undefined;
  }
  for (const part of cookieHeader.split(';')) {
    const separator = part.indexOf('=');
    if (separator === -1) {
      continue;
    }
    if (part.slice(0, separator).trim() !== name) {
      continue;
    }
    try {
      return decodeURIComponent(part.slice(separator + 1).trim());
    } catch {
      return undefined;
    }
  }
  return undefined;
}

/**
 * The visitor's language choice: an explicit `?lng=` wins so a shared link can
 * open in English, then the persisted cookie. Browsers are deliberately not
 * auto-detected -- a Chinese-first site should not open in English just because
 * the browser prefers it.
 */
export function readLocalePreference(): Locale {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return DEFAULT_LOCALE;
  }
  const fromQuery = parseLocale(
    new URL(window.location.href).searchParams.get('lng'),
  );
  if (fromQuery !== undefined) {
    return fromQuery;
  }
  return (
    parseLocale(readCookie(document.cookie, LOCALE_COOKIE)) ?? DEFAULT_LOCALE
  );
}

/** Persist the user's explicit language choice (browser only). */
export function writeLocaleCookie(locale: Locale): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${COOKIE_MAX_AGE}; samesite=lax`;
}
