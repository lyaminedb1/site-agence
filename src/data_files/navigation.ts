/**
 * Structure de navigation : identifiants stables et chemins.
 * Les libellés vivent dans la table de copy (`copy.nav.labels`,
 * `copy.nav.footer.*`), pour qu'un chemin ne dépende jamais d'un texte.
 *
 * `/rendez-vous` n'est pas dans `navLinks` : c'est le bouton d'appel à
 * l'action de la barre de navigation, pas un lien de menu parmi d'autres.
 */
export type NavLinkId = 'home' | 'methode' | 'agence' | 'faq';

export const navLinks: { id: NavLinkId; path: string }[] = [
  { id: 'home', path: '/' },
  { id: 'methode', path: '/methode' },
  { id: 'agence', path: '/qui-sommes-nous' },
  { id: 'faq', path: '/faq' },
];

export type FooterSectionId = 'agence' | 'legal';
export type FooterLinkId =
  | 'methode'
  | 'quiSommesNous'
  | 'faq'
  | 'rendezVous'
  | 'mentions'
  | 'confidentialite';

export const footerSections: {
  id: FooterSectionId;
  links: { id: FooterLinkId; path: string }[];
}[] = [
  {
    id: 'agence',
    links: [
      { id: 'methode', path: '/methode' },
      { id: 'quiSommesNous', path: '/qui-sommes-nous' },
      { id: 'faq', path: '/faq' },
      { id: 'rendezVous', path: '/rendez-vous' },
    ],
  },
  {
    id: 'legal',
    links: [
      { id: 'mentions', path: '/mentions-legales' },
      { id: 'confidentialite', path: '/confidentialite' },
    ],
  },
];

/**
 * Réseaux sociaux. À remplacer par les vrais comptes, ou à retirer :
 * un lien social qui pointe vers un profil vide coûte plus qu'il ne rapporte.
 */
export const socialLinks = {
  linkedIn: 'https://www.linkedin.com/',
  x: 'https://x.com/',
};
