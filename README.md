# Site de l'agence — squelette

Base : [ScrewFast](https://github.com/mearashadowfax/ScrewFast) (MIT), commit `42a4355`, dépouillé.
Astro 7 · Tailwind 4 · aucun framework d'interface, pas de base de données.

## Démarrer

```bash
pnpm install
```

```bash
pnpm dev
```

```bash
pnpm build && pnpm test:smoke && pnpm test:ready
```

`pnpm build` enchaîne `astro check` (types), la construction et la minification.

**Deux vérifications, deux rôles.** `pnpm test:smoke` contrôle l'intégrité
technique du build — les 8 pages, leur titre, leur description, et surtout la
présence en clair du téléphone, de l'e-mail et du lien de réservation sur
`/rendez-vous/`. Il doit rester vert en permanence.

`pnpm test:ready` contrôle si le site est publiable : il cherche les valeurs
d'attente (domaine d'exemple, « à compléter », téléphone fictif, identifiant
Cal.com fictif). **Il est rouge par construction tant que le contenu réel n'a
pas été saisi** — c'est son travail. La liste du tableau ci-dessous devient
ainsi une vérification exécutable plutôt qu'une liste qu'on oublie.

`pnpm icons` régénère le favicon et l'icône PWA depuis
`scripts/generate-icons.mjs`.

## 🔴 À faire avant toute mise en ligne

Le site est fonctionnel mais **il ne doit pas être publié en l'état**.

| #   | Quoi                                                                                 | Où                                                             |
| --- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| 1   | Nom de l'agence, domaine, coordonnées réelles                                        | `src/data_files/constants.ts` (`SITE`, `CONTACT`)              |
| 2   | Même domaine dans la config                                                          | `astro.config.mjs` (`site`)                                    |
| 3   | Identifiant Cal.com réel                                                             | `src/data_files/constants.ts` (`BOOKING.calLink`)              |
| 4   | Prénoms, noms, parcours et **photos** des deux associés                              | `src/copy/fr.ts` → `agence.membres`                            |
| 5   | Mentions légales complètes (SIRET, régime de TVA, hébergeur, médiateur)              | `src/copy/fr.ts` → `legal.mentions`                            |
| 6   | Politique de confidentialité : nommer chaque sous-traitant et les transferts hors UE | `src/copy/fr.ts` → `legal.confidentialite`                     |
| 7   | Comptes sociaux réels, ou retirer les liens                                          | `src/data_files/navigation.ts`                                 |
| 8   | Vrai logo et vraie icône                                                             | `src/components/BrandLogo.astro`, `scripts/generate-icons.mjs` |

`pnpm test:ready` couvre les points 1 à 4 et 8 de ce tableau. Les points 5 et 6
(mentions légales et politique de confidentialité) demandent une relecture
humaine qu'aucun test ne remplace.

## Comment c'est organisé

```
src/
  pages/          une route = 4 lignes, qui rend une vue
  views/          une vue = la composition d'une page
  components/
    sections/agency/   composants écrits pour ce site
    sections/, ui/     composants hérités du template
  copy/fr.ts      TOUT le texte du site, en un seul fichier
  data_files/     constantes, navigation
  layouts/        MainLayout : <head>, navbar, footer
```

**Le texte ne vit jamais dans un composant.** Pour modifier une phrase, ouvrir
`src/copy/fr.ts` et rien d'autre. Les seuils commerciaux (commission, ticket
plancher, taux de closing, fenêtre d'attribution, délai de remboursement) sont
dans `CRITERIA` (`src/data_files/constants.ts`) et injectés dans la copy : les
changer à un seul endroit les met à jour sur toutes les pages.

Le site est monolingue. La machinerie de locale est conservée (`src/utils/locale.ts`) :
pour ajouter une langue, étendre `MARKETING_LOCALES`, créer la table de copy,
et `astro check` signalera chaque clé manquante.

## Les pages

| Route                                   | Rôle                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------- |
| `/`                                     | Promesse, modèle de commission, filtre d'éligibilité, méthode, vidéos, extrait de FAQ     |
| `/methode`                              | Le processus en détail — il tient lieu de preuve tant qu'il n'y a pas de référence client |
| `/qui-sommes-nous`                      | Les deux associés. Sans client à citer, c'est la seule chose vérifiable                   |
| `/rendez-vous`                          | Critères d'éligibilité **puis** calendrier                                                |
| `/faq`                                  | Dont la fenêtre d'attribution et la règle de remboursement                                |
| `/mentions-legales`, `/confidentialite` | Obligatoire                                                                               |

## Ajouter une vidéo

Étude de cas, présentation, extrait d'entretien : renseigner `VIDEOS` dans
`src/data_files/constants.ts` (un exemple commenté y attend). **Tant que la
liste est vide, la section n'existe pas dans le HTML** — pas de cadre vide ni
de « bientôt disponible » en production.

Comme le calendrier, le lecteur ne part qu'au clic : la vignette est dessinée
en local, sans miniature chargée depuis l'hébergeur, car cette seule image
suffirait à lui signaler la visite. YouTube est lu via `youtube-nocookie.com`.
Un hébergeur qui n'est ni YouTube ni Vimeo doit être ajouté en `frame-src`
dans `vercel.json`, sinon la vidéo sera bloquée en production.

## Trois choix à ne pas défaire

**1. Le repli de contact est du HTML, pas du script.**
Sur `/rendez-vous/`, le lien direct vers le calendrier, le téléphone et
l'e-mail sont rendus côté serveur et restent visibles même quand le calendrier
s'affiche. Les bloqueurs de publicité et les DNS filtrants bloquent couramment
les iframes tierces : sans repli, un visiteur bloqué repart sans que personne
ne le sache, et c'est l'unique chemin de conversion du site. Le test de fumée
vérifie ce point à chaque construction.

**2. Le calendrier ne se charge qu'au clic.**
Rien n'est demandé à `app.cal.com` tant que le visiteur n'a pas appuyé sur
« Afficher le calendrier » — vérifié : zéro requête vers cal.com au chargement,
`window.Cal` indéfini, et exactement deux ressources après le clic. Le module
est un tiers établi hors Union européenne susceptible de déposer ses propres
cookies ; le charger d'office reviendrait à le faire sans que le visiteur
l'ait voulu, sur le site d'une agence dont le métier est le traitement de
données de prospection. La page y gagne aussi en poids pour qui vient
seulement lire les critères.

**3. La page de rendez-vous filtre, elle ne convertit pas au maximum.**
Les critères d'éligibilité sont affichés avant le calendrier, et l'accueil
indique qui sera refusé. C'est volontaire : l'agence étant payée à la
commission, un rendez-vous non éligible est du temps non payé. Déplacer les
critères après le calendrier augmenterait les réservations et baisserait le
revenu.

## Sécurité et en-têtes

`vercel.json` porte une politique de sécurité de contenu qui autorise
explicitement `app.cal.com` en `frame-src`, `script-src` et `connect-src`.
**Sans cette autorisation, le calendrier ne se charge pas** — la politique du
template, restreinte à `'self'`, l'aurait bloqué silencieusement. En cas de
changement d'hébergeur, ces en-têtes doivent être reportés.

Les dépendances ont été installées avec `--ignore-scripts` et le dépôt a été
cloné sur un commit épinglé. ScrewFast ne publie ni tag ni version : la mise à
jour se fait en comparant avec `main`, pas en suivant une version.

## Ce qui a été retiré du template

Starlight et sa documentation, les collections produits / insights / blog,
l'authentification de démonstration, la tarification, les témoignages, le
second jeu de pages en anglais, le sélecteur de langue, le formulaire de
contact factice et le champ de newsletter du pied de page. Les dépendances
devenues inutiles (`@astrojs/starlight`, `@astrojs/mdx`, `gsap`, `clipboard`,
`astro-vtbot`) ont été désinstallées.

Le logotype et l'icône sont provisoires : le nom en toutes lettres
(`src/components/BrandLogo.astro`) et une marque géométrique neutre
(`pnpm icons`). Le template livrait son propre logo en favicon et son propre
nom dans le manifeste PWA — invisible sur une capture d'écran, présent dans
l'onglet de chaque page. `pnpm test:ready` échoue désormais si la chaîne
« ScrewFast » réapparaît où que ce soit dans le site construit.
