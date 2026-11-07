/**
 * Chargement du calendrier Cal.com, **au clic seulement**.
 *
 * Rien n'est demandé à app.cal.com tant que le visiteur n'a pas appuyé sur le
 * bouton. C'est délibéré : le module est un tiers établi hors Union
 * européenne, susceptible de déposer ses propres cookies. Le charger
 * automatiquement reviendrait à le faire sans que le visiteur l'ait voulu, sur
 * le site d'une agence dont le métier est précisément le traitement de données
 * de prospection. Le clic rend aussi la page nettement plus légère pour qui
 * vient seulement lire les critères.
 *
 * Le talon `window.Cal` et sa file d'attente sont repris tels que Cal.com les
 * publie : embed.js s'attend à les trouver et lève « Cal is not defined » si
 * l'on se contente de charger le script puis d'appeler l'API.
 *
 * Si ce script est bloqué ou échoue, la page reste utilisable : le lien
 * direct, le téléphone et l'e-mail sont rendus en HTML.
 */
const container = document.getElementById('cal-inline');
const trigger = document.getElementById('cal-load');
const calLink = container?.dataset.calLink;

function installStub() {
  (function (C, A, L) {
    const p = function (a, ar) {
      a.q.push(ar);
    };
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          const script = d.createElement('script');
          script.src = A;
          d.head.appendChild(script);
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === 'string') {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ['initNamespace', namespace]);
          } else {
            p(cal, ar);
          }
          return;
        }
        p(cal, ar);
      };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');
}

if (container && trigger && calLink) {
  trigger.addEventListener(
    'click',
    () => {
      trigger.setAttribute('disabled', '');
      trigger.hidden = true;
      container.hidden = false;

      installStub();
      window.Cal('init', { origin: 'https://app.cal.com' });
      window.Cal('inline', {
        elementOrSelector: '#cal-inline',
        calLink,
        config: { layout: 'month_view' },
      });
    },
    { once: true }
  );
}
