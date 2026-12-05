/**
 * Contrôle de publication : le site est-il prêt à être rendu public ?
 *
 * Distinct de `test:smoke`, qui vérifie l'intégrité technique du build et doit
 * rester vert en permanence. Celui-ci cherche les valeurs d'attente, et il est
 * **rouge par construction** tant que le contenu réel n'a pas été saisi.
 * C'est son travail : il transforme la liste « à faire avant mise en ligne »
 * du README en vérification exécutable, au lieu d'une liste qu'on oublie.
 *
 * Usage : npm run build && npm run test:ready
 */
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { readdir } from 'node:fs/promises';

const DIST = 'dist';

/** Chaînes qui ne doivent plus apparaître dans le site publié. */
const PLACEHOLDERS = [
  { needle: 'exemple-agence.fr', why: 'domaine d’exemple' },
  { needle: 'à compléter', why: 'texte d’attente' },
  { needle: 'À compléter', why: 'texte d’attente' },
  { needle: 'Prénom Nom', why: 'nom d’associé non renseigné' },
  { needle: '+33 6 00 00 00 00', why: 'numéro de téléphone fictif' },
  { needle: 'exemple/diagnostic-30min', why: 'identifiant Cal.com fictif' },
  { needle: 'TODO', why: 'tâche laissée dans le code' },
  { needle: 'ScrewFast', why: 'marque du template d’origine' },
];

async function htmlFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFiles(full)));
    else if (/\.(html|xml|json|webmanifest)$/.test(entry.name))
      found.push(full);
  }
  return found;
}

if (!existsSync(DIST)) {
  console.error('dist/ absent — lancer `npm run build` d’abord.');
  process.exit(1);
}

const problems = [];

for (const file of await htmlFiles(DIST)) {
  const content = await readFile(file, 'utf8');
  for (const { needle, why } of PLACEHOLDERS) {
    if (content.includes(needle)) {
      problems.push(`${file} : ${why} (« ${needle} »)`);
    }
  }
}

if (problems.length) {
  console.error(
    `\nLe site n’est pas prêt à être publié — ${problems.length} occurrence(s) :\n`
  );
  // Regroupé par motif, sinon la même valeur d'attente se répète sur 8 pages.
  const byReason = new Map();
  for (const problem of problems) {
    const reason = problem.slice(problem.indexOf(' : ') + 3);
    byReason.set(reason, (byReason.get(reason) ?? 0) + 1);
  }
  for (const [reason, count] of byReason) {
    console.error(`  - ${reason} — ${count} page(s)`);
  }
  console.error(
    '\nVoir la liste « À faire avant toute mise en ligne » du README.\n'
  );
  process.exit(1);
}

console.log('Aucune valeur d’attente trouvée : le site peut être publié.');
