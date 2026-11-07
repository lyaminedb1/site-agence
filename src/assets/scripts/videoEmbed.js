/**
 * Insère le lecteur vidéo au clic, et seulement au clic.
 *
 * Aucune requête ne part vers l'hébergeur tant que le visiteur n'a pas lancé
 * la lecture : ni le script du lecteur, ni même une miniature — une image
 * chargée depuis YouTube suffirait à lui signaler la visite. L'URL de lecture
 * est calculée côté serveur et lue sur `data-embed-url`, pour que ce fichier
 * ne contienne aucune donnée de configuration.
 *
 * Si ce script est bloqué, la page reste lisible : la vignette ne fait rien,
 * mais rien n'est cassé.
 */
for (const slot of document.querySelectorAll('.video-slot')) {
  const button = slot.querySelector('.video-play');
  const url = slot.dataset.embedUrl;
  const title = slot.dataset.title ?? '';
  if (!button || !url) continue;

  button.addEventListener(
    'click',
    () => {
      const iframe = document.createElement('iframe');
      iframe.src = url;
      iframe.title = title;
      iframe.loading = 'lazy';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.className = 'absolute inset-0 h-full w-full border-0';
      slot.replaceChildren(iframe);
      iframe.focus();
    },
    { once: true }
  );
}
