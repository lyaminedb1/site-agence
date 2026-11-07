/**
 * Locale du site.
 *
 * Le site est monolingue (français). Le module est conservé parce que la mise
 * en page, les métadonnées et le sitemap en dépendent, et parce qu'ajouter une
 * langue plus tard ne demandera que d'étendre `MARKETING_LOCALES`.
 *
 * Toutes les fonctions sont pures, donc testables sans Astro.
 */

export const MARKETING_LOCALES = ['fr'] as const;
export type MarketingLocale = (typeof MARKETING_LOCALES)[number];

export const DEFAULT_LOCALE: MarketingLocale = 'fr';

/** Locales portant un préfixe d'URL (toutes sauf la locale par défaut). */
const PREFIXED_LOCALES: readonly MarketingLocale[] = MARKETING_LOCALES.filter(
  locale => locale !== DEFAULT_LOCALE
);

/** Constantes par locale : libellé, balises de langue, étiquette Intl. */
export const LOCALE_INFO: Record<
  MarketingLocale,
  {
    /** Libellé lisible, pour un éventuel sélecteur de langue. */
    label: string;
    /** Valeur de `<html lang>` et de `hreflang`. */
    lang: string;
    /** Valeur de `og:locale`. */
    ogLocale: string;
    /** Valeur de `inLanguage` (schema.org). */
    inLanguage: string;
    /** Étiquette BCP 47 pour le formatage `Intl`. */
    intl: string;
  }
> = {
  fr: {
    label: 'Français',
    lang: 'fr',
    ogLocale: 'fr_FR',
    inLanguage: 'fr',
    intl: 'fr-FR',
  },
};

export function isMarketingLocale(value: unknown): value is MarketingLocale {
  return (
    typeof value === 'string' &&
    (MARKETING_LOCALES as readonly string[]).includes(value)
  );
}

/**
 * Sépare un chemin en la locale qui le préfixe et le reste du chemin.
 * La locale par défaut n'a pas de préfixe, donc en site monolingue le chemin
 * est toujours renvoyé tel quel.
 */
export function splitLocale(pathname: string): {
  locale: MarketingLocale;
  path: string;
} {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of PREFIXED_LOCALES) {
    const prefix = `/${locale}`;
    if (normalized === prefix) return { locale, path: '/' };
    if (normalized.startsWith(`${prefix}/`)) {
      return { locale, path: normalized.slice(prefix.length) };
    }
  }
  return { locale: DEFAULT_LOCALE, path: normalized };
}

/** Résout la locale de la requête courante. */
export function resolveLocale(
  pathname: string,
  currentLocale?: string | undefined
): MarketingLocale {
  const { locale } = splitLocale(pathname);
  if (locale !== DEFAULT_LOCALE) return locale;
  if (isMarketingLocale(currentLocale)) return currentLocale;
  return DEFAULT_LOCALE;
}

/**
 * Construit un chemin relatif au site pour une locale.
 * Les fragments et les URL absolues passent tels quels.
 */
export function localePath(locale: MarketingLocale, path = '/'): string {
  if (path.startsWith('#') || /^[a-z]+:/i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  if (clean === '/') return `/${locale}`;
  return `/${locale}${clean}`;
}

/** La même page dans chaque locale, pour les liens hreflang. */
export function alternatePaths(
  pathname: string
): Record<MarketingLocale, string> {
  const { path } = splitLocale(pathname);
  return Object.fromEntries(
    MARKETING_LOCALES.map(locale => [locale, localePath(locale, path)])
  ) as Record<MarketingLocale, string>;
}
