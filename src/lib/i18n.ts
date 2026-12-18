/**
 * Locale registry and language negotiation helpers for Draft Zenith.
 *
 * This is the shared foundation for URL routing, browser-language selection,
 * document metadata, and RTL presentation. It deliberately does not infer a
 * visitor's language from their geographic location.
 */

export const DEFAULT_LOCALE = "en" as const;

export const SUPPORTED_LOCALES = [
  "en",
  "ar",
  "es",
  "fr",
  "de",
  "pt",
  "zh",
  "hi",
  "ja",
  "it",
] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type TextDirection = "ltr" | "rtl";

export type LocaleDefinition = {
  code: Locale;
  englishName: string;
  nativeName: string;
  direction: TextDirection;
};

export const LOCALE_DEFINITIONS: readonly LocaleDefinition[] = [
  { code: "en", englishName: "English", nativeName: "English", direction: "ltr" },
  { code: "ar", englishName: "Arabic", nativeName: "العربية", direction: "rtl" },
  { code: "es", englishName: "Spanish", nativeName: "Español", direction: "ltr" },
  { code: "fr", englishName: "French", nativeName: "Français", direction: "ltr" },
  { code: "de", englishName: "German", nativeName: "Deutsch", direction: "ltr" },
  { code: "pt", englishName: "Portuguese", nativeName: "Português", direction: "ltr" },
  { code: "zh", englishName: "Chinese", nativeName: "中文", direction: "ltr" },
  { code: "hi", englishName: "Hindi", nativeName: "हिन्दी", direction: "ltr" },
  { code: "ja", englishName: "Japanese", nativeName: "日本語", direction: "ltr" },
  { code: "it", englishName: "Italian", nativeName: "Italiano", direction: "ltr" },
] as const;

const localeSet: ReadonlySet<string> = new Set(SUPPORTED_LOCALES);

/** Return true only for a locale code supported by this release. */
export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return typeof value === "string" && localeSet.has(value);
}

/**
 * Resolve a locale-like value such as "es-MX" or "zh-Hans" to a supported
 * base locale. Unsupported values return null rather than silently changing
 * the visitor's preference.
 */
export function normalizeLocale(value: string | null | undefined): Locale | null {
  if (!value) return null;

  const normalized = value.trim().replace(/_/g, "-").toLowerCase();
  if (!normalized) return null;

  const exact = normalized.split("-")[0];
  return isSupportedLocale(exact) ? exact : null;
}

/**
 * Choose the first supported browser language, falling back to English.
 * Pass navigator.languages in the browser; this function is safe to call
 * during server rendering because it does not access browser globals.
 */
export function resolvePreferredLocale(
  preferredLanguages: readonly string[],
): Locale {
  for (const language of preferredLanguages) {
    const locale = normalizeLocale(language);
    if (locale) return locale;
  }

  return DEFAULT_LOCALE;
}

/** Return the writing direction required by the selected locale. */
export function getLocaleDirection(locale: Locale): TextDirection {
  return LOCALE_DEFINITIONS.find((definition) => definition.code === locale)
    ?.direction ?? "ltr";
}


/**
 * Read a locale prefix from a pathname. Returns null when the first segment
 * is not one of the supported locale codes.
 */
export function getLocaleFromPathname(pathname: string): Locale | null {
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  return normalizeLocale(firstSegment);
}

/**
 * Remove a supported locale prefix while preserving the rest of the path.
 * The root path remains "/".
 */
export function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (!segments.length || !normalizeLocale(segments[0])) return pathname || "/";
  const remainder = segments.slice(1).join("/");
  return remainder ? `/${remainder}` : "/";
}

/**
 * Build a locale-prefixed URL path. English is also prefixed so every
 * language has a consistent, explicit URL namespace.
 */
export function getLocalizedPathname(locale: Locale, pathname: string): string {
  const unlocalizedPath = stripLocalePrefix(pathname);
  const normalizedPath = unlocalizedPath.startsWith("/")
    ? unlocalizedPath
    : `/${unlocalizedPath}`;
  return normalizedPath === "/"
    ? `/${locale}`
    : `/${locale}${normalizedPath}`;
}
