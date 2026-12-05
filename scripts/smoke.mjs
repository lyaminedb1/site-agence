/**
 * Test de fumée du site construit.
 *
 * Vérifie que chaque page attendue existe dans `dist/`, qu'elle porte un
 * titre et une description, et surtout que la page de rendez-vous contient
 * bien le repli en clair (lien direct, téléphone, e-mail). Ce dernier point
 * est la seule protection contre une régression silencieuse du tunnel de
 * conversion : si un jour quelqu'un déplace le repli dans un script, le
 * calendrier bloqué ne laissera plus aucun moyen de contact.
 *
 * Usage : npm run build && npm run test:smoke
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';

const PAGES = [
  '/',
  '/methode/',
  '/qui-sommes-nous/',
  '/rendez-vous/',
  '/faq/',
  '/mentions-legales/',
  '/confidentialite/',
  '/404',
];

const failures = [];

function fail(page, message) {
  failures.push(`${page} : ${message}`);
}

function fileFor(page) {
  if (page === '/404') return join(DIST, '404.html');
  if (page === '/') return join(DIST, 'index.html');
  return join(DIST, page.replace(/^\/|\/$/g, ''), 'index.html');
}

for (const page of PAGES) {
  const file = fileFor(page);
  if (!existsSync(file)) {
    fail(page, `fichier absent (${file})`);
    continue;
  }
  const html = await readFile(file, 'utf8');

  if (!/<title>[^<]{10,}<\/title>/.test(html))
    fail(page, 'titre absent ou trop court');
  // Le minifieur réordonne les attributs : on ne peut pas présumer que
  // `name` précède `content`.
  const descriptionTag = [...html.matchAll(/<meta\b[^>]*>/g)]
    .map(match => match[0])
    .find(tag => /\bname=(["'])description\1/.test(tag));
  if (!descriptionTag) fail(page, 'meta description absente');
  else if (!/\bcontent=(["'])(.{30,}?)\1/.test(descriptionTag))
    fail(page, 'meta description trop courte');
  if (/TODO/.test(html)) fail(page, 'contient encore un TODO visible');
}

// Le repli de la page de rendez-vous doit être dans le HTML servi, pas injecté
// par un script.
const booking = await readFile(fileFor('/rendez-vous/'), 'utf8').catch(
  () => ''
);
if (booking) {
  if (!/href="tel:/.test(booking))
    fail('/rendez-vous/', 'numéro de téléphone absent du HTML');
  if (!/href="mailto:/.test(booking))
    fail('/rendez-vous/', 'adresse e-mail absente du HTML');
  if (!/https:\/\/cal\.com\//.test(booking))
    fail('/rendez-vous/', 'lien direct vers le calendrier absent du HTML');
}

// Le sitemap doit exister et ne pas référencer de route supprimée.
const sitemap = join(DIST, 'sitemap-0.xml');
if (!existsSync(sitemap)) {
  failures.push('sitemap : sitemap-0.xml absent');
} else {
  const xml = await readFile(sitemap, 'utf8');
  for (const dead of ['/products', '/services', '/blog', '/insights', '/fr/']) {
    if (xml.includes(dead)) failures.push(`sitemap : contient encore ${dead}`);
  }
}

if (failures.length) {
  console.error(`\n${failures.length} problème(s) :`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(`OK — ${PAGES.length} pages vérifiées, repli de contact présent.`);
