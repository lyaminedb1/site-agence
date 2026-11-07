import type { MarketingLocale } from '@utils/locale';
import { fr } from './fr';

/**
 * Module de copy : une table typée de chaînes d'interface par locale.
 *
 * `Copy` est la forme de la table française, seule table du site. Les
 * composants lisent la table courante depuis `Astro.locals.copy` ; le code qui
 * a déjà une locale en main (vues, `getStaticPaths`) appelle `getCopy()`.
 *
 * Pour ajouter une langue : créer la table, l'ajouter à `tables`, et étendre
 * `MARKETING_LOCALES` dans `@utils/locale`. `astro check` signalera alors
 * toute clé manquante dans la nouvelle table.
 */
export type Copy = typeof fr;

const tables: Record<MarketingLocale, Copy> = { fr };

export function getCopy(locale: MarketingLocale): Copy {
  return tables[locale];
}
