/**
 * Génère les icônes du site : `src/images/icon.png` (favicon et icône PWA) et
 * `src/images/icon-maskable.png` (variante avec marge de sécurité, exigée par
 * Android qui rogne l'icône en forme de cercle ou de goutte).
 *
 * Marque géométrique provisoire, mise en place parce que le template
 * d'origine livrait son propre logo en favicon — détail invisible sur une
 * capture d'écran, mais présent dans l'onglet de chaque page.
 *
 * À remplacer par le vrai logo : modifier le SVG ci-dessous, ou déposer
 * directement deux PNG carrés (512×512) aux mêmes emplacements.
 *
 * Usage : node scripts/generate-icons.mjs
 */
import sharp from 'sharp';

const BACKGROUND = '#262626';
const STROKE = '#fafafa';
const ACCENT = '#ea580c';

/** `padded` réduit la marque à 68 % pour tenir dans la zone sûre d'Android. */
const mark =
  padded => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${padded ? 0 : 96}" fill="${BACKGROUND}"/>
  <g transform="translate(256,256) scale(${padded ? 0.68 : 0.86}) translate(-256,-256)">
    <rect x="104" y="104" width="304" height="304" rx="72" fill="none" stroke="${STROKE}" stroke-width="34"/>
    <circle cx="256" cy="256" r="54" fill="${ACCENT}"/>
  </g>
</svg>`;

await sharp(Buffer.from(mark(false)))
  .png()
  .toFile('src/images/icon.png');
await sharp(Buffer.from(mark(true)))
  .png()
  .toFile('src/images/icon-maskable.png');

console.log('Icônes régénérées dans src/images/.');
