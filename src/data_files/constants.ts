import ogImageSrc from '@images/social.png';

/**
 * Constantes du site. Tout ce qui est marqué TODO doit être remplacé avant
 * la mise en ligne : ce sont des valeurs d'attente, pas des réglages.
 */
export const SITE = {
  // TODO: nom de l'agence
  title: 'Agence Setting',
  tagline: 'Des rendez-vous qualifiés, payés au résultat',
  description:
    "Nous qualifions vos prospects et posons les rendez-vous dans l'agenda de votre closer. Vous ne payez que lorsqu'une vente est signée.",
  descriptionShort:
    "Rendez-vous qualifiés pour offres high-ticket. Payé uniquement quand une vente est signée.",
  // TODO: domaine réel (doit correspondre à `site` dans astro.config.mjs)
  url: 'https://exemple-agence.fr',
  author: 'Agence Setting',
};

/**
 * Coordonnées. Elles doivent rester du HTML visible sur la page
 * rendez-vous : si un bloqueur de publicité empêche l'iframe Cal.com de se
 * charger, c'est le seul moyen de contact qui survit.
 */
export const CONTACT = {
  // TODO: numéro et e-mail réels
  phone: '+33 6 00 00 00 00',
  phoneHref: 'tel:+33600000000',
  email: 'contact@exemple-agence.fr',
  city: 'France',
};

/**
 * Réservation Cal.com. `link` est le lien direct, affiché en clair à côté de
 * l'iframe pour servir de repli.
 */
export const BOOKING = {
  // TODO: identifiant Cal.com réel, p. ex. 'agence/diagnostic-30min'
  calLink: 'exemple/diagnostic-30min',
  get url() {
    return `https://cal.com/${this.calLink}`;
  },
  durationLabel: '30 minutes',
};

/**
 * Seuils d'éligibilité affichés publiquement. Ils viennent de
 * SEUILS-COMMISSION.md ; les modifier ici les met à jour partout.
 */
export const CRITERIA = {
  ticketMin: '4 000 €',
  ticketTarget: '6 000 à 10 000 €',
  closingMin: '20 %',
  commission: '10 %',
  attributionDays: 90,
  refundDays: 14,
};

/**
 * Vidéos affichées sur l'accueil : étude de cas, présentation, extrait
 * d'entretien. Tant que la liste est vide, **la section ne s'affiche pas** —
 * aucun cadre vide ne part en production.
 *
 * Rien n'est demandé au service d'hébergement avant un clic du visiteur :
 * la vignette est dessinée en local, l'iframe n'est insérée qu'ensuite. Même
 * raison que pour le calendrier — un lecteur vidéo tiers dépose ses propres
 * cookies, et YouTube n'est pas établi dans l'Union européenne.
 *
 * Pour ajouter une vidéo, décommenter et renseigner `id` :
 *   - YouTube : l'identifiant seul, par exemple `dQw4w9WgXcQ` pour
 *     youtube.com/watch?v=dQw4w9WgXcQ (lu via youtube-nocookie.com) ;
 *   - Vimeo : l'identifiant numérique, par exemple `76979871`.
 *
 * Ajouter un hébergeur demande aussi de l'autoriser en `frame-src` dans
 * `vercel.json`, sans quoi la vidéo sera bloquée en production.
 */
export type VideoProvider = 'youtube' | 'vimeo';

export interface VideoItem {
  provider: VideoProvider;
  id: string;
  /** Titre affiché sur la vignette et donné à l'iframe comme nom accessible. */
  title: string;
  /** Une ou deux phrases : ce que la vidéo montre, et pourquoi la regarder. */
  description: string;
  /** Durée affichée, par exemple « 4 min ». Facultatif. */
  duration?: string;
}

export const VIDEOS: VideoItem[] = [
  // {
  //   provider: 'youtube',
  //   id: 'xxxxxxxxxxx',
  //   title: 'Étude de cas — 0 à 12 rendez-vous par mois',
  //   description:
  //     "Ce que nous avons changé dans les conversations entrantes, et ce que ça a donné sur le pipeline.",
  //   duration: '4 min',
  // },
];

export const OG = {
  image: ogImageSrc,
};
