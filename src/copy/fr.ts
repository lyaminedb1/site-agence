import { CRITERIA } from '@data/constants';

/**
 * Table de copy du site (français, locale unique).
 *
 * Règles de rédaction, qui ne sont pas cosmétiques :
 *
 * 1. Jamais « on vend pour vous », « on négocie », « on signe vos clients ».
 *    Un pouvoir de négociation ou de signature expose à une requalification
 *    du contrat d'apporteur d'affaires en statut d'agent commercial, qui
 *    ouvre une indemnité de fin de contrat. Le métier s'écrit : on qualifie,
 *    on pose des rendez-vous.
 * 2. Aucune preuve inventée : pas de témoignage, pas de logo client, pas de
 *    chiffre de résultat. L'agence se lance ; le public visé reconnaît ces
 *    codes mieux que personne et les lit comme un aveu.
 * 3. Les critères d'exclusion sont publics. Payés à la commission, le temps
 *    est la ressource rare : le site doit filtrer, pas maximiser les RDV.
 * 4. Un seul registre : vouvoiement, sur toutes les pages.
 */
export const fr = {
  site: {
    description:
      "Nous qualifions vos prospects et posons les rendez-vous dans l'agenda de votre closer. Vous ne payez que lorsqu'une vente est signée.",
    descriptionShort:
      'Rendez-vous qualifiés pour offres high-ticket, payés au résultat.',
    ogTitle: 'Des rendez-vous qualifiés, payés au résultat',
    ogDescription:
      "Setting pour offres high-ticket : nous qualifions, vous closez. Commission de 10 % sur les ventes signées, rien d'autre.",
  },

  layout: {
    skipToContent: 'Aller au contenu',
    toggleNavigation: 'Afficher la navigation',
    darkTheme: 'Activer le thème sombre',
    lightTheme: 'Activer le thème clair',
    toggleTheme: 'Changer de thème',
  },

  nav: {
    cta: 'Vérifier si on peut travailler ensemble',
    labels: {
      home: 'Accueil',
      methode: 'Méthode',
      agence: "L'agence",
      faq: 'Questions',
    },
    footer: {
      sectionTitles: {
        agence: "L'agence",
        legal: 'Informations légales',
      },
      links: {
        methode: 'Méthode',
        quiSommesNous: 'Qui sommes-nous',
        faq: 'Questions fréquentes',
        rendezVous: 'Prendre rendez-vous',
        mentions: 'Mentions légales',
        confidentialite: 'Politique de confidentialité',
      },
      contactTitle: 'Nous joindre',
      contactNote:
        'Par téléphone ou par e-mail, sans passer par le formulaire de réservation.',
    },
  },

  banner: {
    dismiss: 'Fermer',
    region: "Bannière d'information",
  },

  notFound: {
    title: 'Page introuvable',
    subTitle: "Cette page n'existe pas.",
    content:
      'Le lien est peut-être périmé. Les pages utiles sont accessibles depuis la navigation, et la prise de rendez-vous reste ouverte.',
    goHome: "Retour à l'accueil",
    goBack: 'Page précédente',
  },

  home: {
    hero: {
      title: 'Des rendez-vous qualifiés dans votre agenda. Payés à la vente.',
      subTitle:
        "Nous qualifions vos prospects entrants et posons les rendez-vous pour votre closer. Vous ne nous payez que lorsqu'une vente est signée : " +
        `${CRITERIA.commission} du montant, et rien d'autre. Pas de forfait mensuel, pas d'engagement à vide.`,
      primaryBtn: 'Vérifier si on peut travailler ensemble',
      secondaryBtn: 'Voir comment nous travaillons',
    },

    commission: {
      title: 'Pourquoi nous ne facturons pas de forfait',
      subTitle:
        "Une agence de setting classique facture entre 1 500 et 3 500 € par mois, que ça vende ou non. Nous avons choisi l'inverse : si nos rendez-vous ne se transforment pas, nous ne gagnons rien. Cela nous oblige à ne prendre que les dossiers où nous savons produire du résultat — d'où les critères ci-dessous, que nous affichons plutôt que de les découvrir en rendez-vous.",
      points: [
        {
          heading: `${CRITERIA.commission} sur les ventes signées`,
          content:
            "Calculée sur le montant hors taxes. Aucun frais d'entrée, aucun abonnement, aucun minimum mensuel.",
          svg: 'verified',
        },
        {
          heading: `Attribution sur ${CRITERIA.attributionDays} jours`,
          content:
            'Chaque rendez-vous est consigné le jour où il est posé. Une vente conclue dans les ' +
            `${CRITERIA.attributionDays} jours nous est due, au-delà elle ne l'est pas. Écrit d'avance, jamais renégocié après coup.`,
          svg: 'clipboard',
        },
        {
          heading: `Remboursement sous ${CRITERIA.refundDays} jours : commission reprise`,
          content:
            'Si votre client se rétracte dans ce délai, nous ne gardons rien. Nous sommes payés sur des ventes qui tiennent.',
          svg: 'checkCircle',
        },
      ],
    },

    pourQui: {
      title: 'À qui cela s’adresse, et à qui cela ne s’adresse pas',
      subTitle:
        "Notre modèle ne fonctionne pas pour tout le monde, et vous faire perdre un rendez-vous d'évaluation ne nous intéresse pas. Les quatre conditions ci-dessous sont cumulatives.",
      oui: {
        heading: 'Nous pouvons travailler ensemble si',
        items: [
          `votre offre se vend au moins ${CRITERIA.ticketMin} hors taxes, idéalement ${CRITERIA.ticketTarget} ;`,
          "un closer est déjà en place — vous, ou quelqu'un de votre équipe ;",
          `ce closer connaît son taux de transformation, et il est d'au moins ${CRITERIA.closingMin} sur rendez-vous qualifiés ;`,
          'votre offre a déjà été vendue plusieurs fois, et il existe un flux à travailler : messages, commentaires, liste, formulaires.',
        ],
      },
      non: {
        heading: 'Nous dirons non si',
        items: [
          'votre offre est à moins de ' +
            CRITERIA.ticketMin +
            ' : la commission ne couvrirait pas le travail ;',
          'personne ne close : nous qualifions et posons des rendez-vous, nous ne vendons pas à votre place ;',
          'personne ne sait combien de rendez-vous se transforment : sans mesure, aucun des deux ne peut piloter ;',
          "l'offre n'a jamais été vendue : notre travail n'est pas de valider votre produit.",
        ],
      },
    },

    methode: {
      title: 'Comment ça se passe',
      subTitle:
        "Quatre étapes, sans zone d'ombre. Le détail de chacune est sur la page méthode.",
      stats: [
        {
          stat: '1',
          description:
            "Appel d'évaluation : vos chiffres, nos critères. Vingt minutes, et un non est une réponse acceptable des deux côtés.",
        },
        {
          stat: '2',
          description:
            'Cadrage écrit : canaux, critères de qualification, fait générateur de la commission, fenêtre d’attribution.',
        },
        {
          stat: '3',
          description:
            'Nous travaillons vos conversations et posons les rendez-vous directement dans l’agenda du closer.',
        },
        {
          stat: '4',
          description:
            'Point mensuel sur pièces : rendez-vous posés, présentés, ventes signées, commission due.',
        },
      ],
      mainStatTitle: '0 €',
      mainStatSubTitle: "ce que vous payez tant qu'aucune vente n'est signée.",
    },

    videos: {
      title: 'À voir',
      subTitle:
        'Une étude de cas filmée et une présentation de la méthode, pour juger sur pièces plutôt que sur une page web.',
      playLabel: 'Lancer la vidéo',
      note: "Les vidéos sont hébergées par un service tiers. Rien ne lui est demandé tant que vous n'avez pas lancé la lecture.",
    },

    faqTitle: 'Les questions qui viennent toujours',
    faqLink: 'Voir les huit questions',

    heroAlt: {
      title: 'Vos chiffres passent-ils les critères ?',
      subTitle:
        "Ticket, closer, taux de transformation, flux : si les quatre sont réunis, l'appel d'évaluation prend vingt minutes. S'il en manque un, nous vous le dirons tout de suite plutôt que de vous faire venir pour rien.",
      btn: 'Prendre rendez-vous',
    },
  },

  methode: {
    title: 'Méthode',
    subTitle:
      'Sans client à citer, la seule chose qui vaut quelque chose est la précision de ce que nous faisons. Voici donc le processus entier, y compris ce que nous attendons de vous.',
    cta: 'Prendre rendez-vous',

    etapes: {
      title: 'Le déroulé',
      subTitle: "De l'appel d'évaluation au point mensuel.",
      items: [
        {
          heading: "1. Appel d'évaluation — 20 minutes",
          content:
            "Nous demandons votre ticket moyen, qui close, son taux de transformation et le volume de conversations disponibles. Si un critère manque, nous le disons pendant l'appel.",
          svg: 'question',
        },
        {
          heading: '2. Cadrage écrit',
          content:
            "Canaux travaillés, définition d'un rendez-vous qualifié, fait générateur de la commission, fenêtre d'attribution, liste des prospects déjà à votre pipeline. Rien de tout cela ne se décide après coup.",
          svg: 'clipboard',
        },
        {
          heading: '3. Setting',
          content:
            "Nous travaillons vos conversations entrantes, qualifions sur les critères convenus et posons le rendez-vous directement dans l'agenda du closer.",
          svg: 'chatBubble',
        },
        {
          heading: '4. Point mensuel sur pièces',
          content:
            'Rendez-vous posés, rendez-vous présentés, ventes signées, commission due. Le rapprochement déclenche la facture.',
          svg: 'dashboard',
        },
      ],
    },

    qualifie: {
      title: 'Ce que nous appelons un rendez-vous qualifié',
      subTitle:
        "C'est la définition qui évite toutes les disputes ultérieures, donc elle est écrite au contrat. Un rendez-vous qualifié réunit quatre conditions : la personne a un besoin que votre offre traite, elle a la capacité de payer le ticket, elle décide seule ou avec un décideur présent à l'appel, et elle a confirmé un créneau précis. Un rendez-vous qui ne réunit pas les quatre n'est pas qualifié et ne nous est pas dû.",
    },

    attendu: {
      title: 'Ce que nous attendons de vous',
      subTitle:
        "Notre revenu dépend de votre closer : c'est la particularité du paiement au résultat, et elle vaut d'être dite franchement.",
      items: [
        {
          heading: 'Un accès et un délai de réponse',
          content:
            "Accès aux messageries travaillées, à l'agenda du closer, et une réponse de votre côté sous 24 heures ouvrées. Un rendez-vous qualifié qui attend trois jours est un rendez-vous perdu.",
          svg: 'rocket',
        },
        {
          heading: 'Des chiffres visibles',
          content:
            "Lecture du pipeline ou tableau partagé. Nous sommes payés sur des ventes signées : nous devons pouvoir constater qu'elles le sont.",
          svg: 'books',
        },
        {
          heading: 'Un closer qui tient son taux',
          content: `Nous livrons des rendez-vous qualifiés ; les transformer est votre métier. Si après 40 rendez-vous présentés la transformation reste sous ${'12 %'}, nous pouvons sortir ou revoir la formule — préavis de 30 jours. Un point d'étape est prévu dès 20 rendez-vous.`,
          svg: 'verified',
        },
      ],
    },

    ctaBand: {
      title: 'Reste à savoir si vos chiffres passent',
      subTitle:
        "Vous avez le processus en entier. L'appel d'évaluation ne sert plus qu'à vérifier quatre nombres : ticket, closer, taux de transformation, volume de conversations.",
    },

    conformite: {
      title: 'Conformité',
      subTitle:
        "Nous prospectons pour notre compte et nous travaillons vos conversations : dans les deux cas des données personnelles circulent, et le secteur est connu pour s'en moquer. Nous ne constituons pas de fichiers par aspiration massive, nos messages professionnels mentionnent un droit d'opposition, et le partage des rôles entre responsable de traitement et sous-traitant est écrit dans le contrat qui nous lie. Les sous-traitants que nous utilisons sont nommés dans notre politique de confidentialité.",
    },
  },

  agence: {
    title: 'Qui sommes-nous',
    subTitle:
      "Deux associés. Pas de bureau à montrer, pas de slogan sur la passion. Ce que nous mettons en jeu, c'est notre rémunération : elle est nulle si nos rendez-vous ne se transforment pas.",
    cta: 'Prendre rendez-vous',

    // TODO: remplacer par les vrais prénoms, noms, parcours et photos.
    // Une page « qui sommes-nous » sans visage ni nom ne sert à rien : sans
    // référence client, c'est la seule chose vérifiable que vous offrez.
    membres: [
      {
        heading: 'Prénom Nom — à compléter',
        content:
          "Deux à trois phrases : votre parcours, ce que vous faisiez avant, ce que vous prenez en charge dans l'agence.",
        svg: 'user',
      },
      {
        heading: 'Prénom Nom — à compléter',
        content:
          'Même chose pour le second associé. Une photo de chacun, pas une illustration.',
        svg: 'user',
      },
    ],

    pourquoi: {
      title: 'Pourquoi la commission',
      subTitle:
        "Parce que nous démarrons. Nous demander un forfait mensuel reviendrait à vous faire payer notre apprentissage de votre marché, et nous n'aurions aucun moyen de vous prouver que ça valait le coup. Au résultat, la démonstration se fait d'elle-même : nous ne gagnons que si vous gagnez. L'inconvénient est pour nous, il est assumé.",
    },

    ctaBand: {
      title: 'Les deux places sont-elles encore libres ?',
      subTitle:
        "Nous le disons pendant l'appel, et sur cette page quand elles sont prises. Vingt minutes suffisent à savoir si le dossier tient.",
    },

    capacite: {
      title: 'Deux clients, pas plus',
      subTitle:
        "Le setting demande un travail quotidien sur les conversations. À deux, nous ne pouvons pas suivre correctement plus de deux comptes, et nous préférons le dire que de l'apprendre à vos frais. Quand les places sont prises, nous le signalons sur cette page.",
    },
  },

  rendezVous: {
    title: 'Prendre rendez-vous',
    subTitle:
      "Vingt minutes, en visioconférence. Un seul objectif : savoir si vos chiffres passent nos critères. Si ce n'est pas le cas, nous vous le dirons pendant l'appel et nous ne vous recontacterons pas.",

    criteres: {
      title: 'Avant de réserver, vérifiez ces quatre points',
      subTitle:
        "Ils sont cumulatifs. Si l'un manque, l'appel ne mènera à rien et nous préférons que vous le sachiez maintenant.",
      items: [
        `Votre offre se vend au moins ${CRITERIA.ticketMin} hors taxes.`,
        "Un closer est en place : vous, ou quelqu'un de votre équipe.",
        `Son taux de transformation sur rendez-vous qualifiés est connu, et d'au moins ${CRITERIA.closingMin}.`,
        'Votre offre a déjà été vendue plusieurs fois et il existe un flux de conversations à travailler.',
      ],
    },

    apporter: {
      title: "Ce qu'il faut avoir sous les yeux pendant l'appel",
      items: [
        'votre ticket moyen hors taxes ;',
        'le nombre de rendez-vous que votre closer a tenus le mois dernier, et combien ont abouti ;',
        'le volume de conversations entrantes dont vous disposez par semaine ;',
        'ce que vous avez déjà tenté en prospection, et ce qui a échoué.',
      ],
    },

    load: {
      button: 'Afficher le calendrier',
      note: "Le calendrier est fourni par un prestataire tiers établi aux États-Unis. Il n'est chargé qu'après ce clic : tant que vous ne l'appuyez pas, aucune requête ne part vers lui depuis votre navigateur.",
    },

    fallback: {
      title: 'Le module de réservation ne s’affiche pas ?',
      content:
        "Certains bloqueurs de publicité empêchent le chargement du calendrier. Dans ce cas, utilisez le lien direct, le téléphone ou l'e-mail ci-dessous : nous répondons aux trois.",
      directLink: 'Ouvrir le calendrier dans un nouvel onglet',
    },

    rgpd: "Les informations que vous saisissez dans le calendrier (nom, e-mail, téléphone, motif) sont traitées pour organiser ce rendez-vous et transmises à notre prestataire de réservation, établi aux États-Unis. Le module n'est chargé qu'à votre demande. Le détail, la durée de conservation et vos droits figurent dans notre politique de confidentialité.",
  },

  faq: {
    title: 'Questions fréquentes',
    ctaBand: {
      title: 'Une question qui ne figure pas ici ?',
      subTitle:
        "Posez-la pendant l'appel d'évaluation : vingt minutes, et nous répondons aussi à celles qui fâchent.",
    },
    subTitle:
      'Les deux premières réponses sont celles qui comptent : ce sont elles qui créent les litiges quand elles ne sont pas écrites avant de commencer.',
    groups: {
      faqs: [
        {
          question: `Sur quelle durée une vente vous est-elle due ?`,
          answer: `${CRITERIA.attributionDays} jours à compter du rendez-vous posé. Chaque rendez-vous est consigné le jour même, avec le nom du prospect, la date et le canal. Une vente signée dans cette fenêtre nous est due ; au-delà, non. La liste des prospects déjà présents à votre pipeline est établie et signée le premier jour, ce qui évite d'avoir à discuter après coup de qui a amené qui.`,
        },
        {
          question: 'Et si le client se fait rembourser ?',
          answer: `Si le remboursement intervient dans les ${CRITERIA.refundDays} jours suivant la signature, la commission est reprise intégralement : nous ne gardons rien. Au-delà, elle est acquise — un abandon tardif relève de la relation client, pas de notre travail de qualification. Pour les paiements en plusieurs fois, la commission est calculée sur le montant signé et facturée en deux temps : la moitié à la signature, la moitié à l'encaissement de la deuxième mensualité.`,
        },
        {
          question: 'Pourquoi demandez-vous le taux de closing de mon closer ?',
          answer:
            "Parce que notre revenu en dépend directement. À ticket égal, un closer qui transforme 10 % au lieu de 20 % divise notre rémunération par deux sans que notre travail ait changé. Un prospect qui ne connaît pas ce chiffre ne mesure pas son activité, et nous ne pouvons alors ni l'un ni l'autre piloter quoi que ce soit.",
        },
        {
          question: 'Vendez-vous à ma place ?',
          answer:
            "Non, et c'est volontaire. Nous qualifions les prospects et posons les rendez-vous ; la négociation et la signature restent chez vous. Nous n'avons aucun pouvoir de négocier vos prix ni de conclure en votre nom — c'est la définition même de notre rôle, et cela clarifie la relation juridique entre nous.",
        },
        {
          question: 'Demandez-vous une exclusivité ?',
          answer:
            "Nous ne demandons pas l'exclusivité de votre marché. En revanche, nous travaillons un canal et un flux définis au cadrage : si une autre agence travaille les mêmes conversations en parallèle, l'attribution devient impossible à établir et nous ne pourrons pas intervenir.",
        },
        {
          question: "Quelle est la durée d'engagement ?",
          answer:
            "Aucune durée minimale ne vous est imposée : vous ne payez rien tant qu'aucune vente n'est signée, un engagement de durée n'aurait donc pas de sens. De notre côté, nous nous réservons le droit de sortir si la transformation reste durablement basse, avec un préavis de 30 jours et un point d'étape chiffré avant toute décision.",
        },
        {
          question: 'À qui appartiennent les conversations et les contacts ?',
          answer:
            "À vous. Nous travaillons dans vos outils et sur vos canaux ; nous n'emportons aucun fichier à la fin de la relation. Le partage des responsabilités sur les données personnelles est écrit dans le contrat.",
        },
        {
          question: 'Combien de clients prenez-vous ?',
          answer:
            "Deux. Le setting demande un travail quotidien et nous sommes deux associés. Au-delà, la qualité des conversations baisse, donc la transformation baisse, donc nous ne gagnons plus rien : la limite nous protège autant qu'elle vous protège.",
        },
      ],
    },
  },

  legal: {
    mentions: {
      title: 'Mentions légales',
      subTitle:
        'Informations obligatoires relatives à l’éditeur du site et à son hébergeur.',
      // TODO: compléter avant la mise en ligne. Tant que ces champs portent
      // des valeurs d'attente, le site ne doit pas être rendu public.
      blocks: [
        {
          heading: 'Éditeur du site',
          content:
            'Dénomination, forme juridique, adresse du siège, numéro SIRET, code APE, nom du responsable de la publication, adresse e-mail et numéro de téléphone. À compléter.',
        },
        {
          heading: 'Régime de TVA',
          content:
            'Mention applicable à votre régime, par exemple « TVA non applicable, article 293 B du CGI » en franchise en base. À compléter selon votre situation.',
        },
        {
          heading: 'Hébergeur',
          content:
            "Nom, adresse et numéro de téléphone de l'hébergeur du site. À compléter une fois l'hébergement choisi.",
        },
        {
          heading: 'Médiation de la consommation',
          content:
            "Si vous contractez avec des personnes physiques agissant en dehors de leur activité professionnelle, l'adhésion à un médiateur de la consommation est obligatoire et ses coordonnées doivent figurer ici. À compléter ou à retirer selon votre clientèle.",
        },
        {
          heading: 'Propriété intellectuelle',
          content:
            'Les textes et éléments graphiques de ce site sont protégés. Toute reproduction sans autorisation est interdite.',
        },
      ],
    },

    confidentialite: {
      title: 'Politique de confidentialité',
      subTitle:
        'Comment nous traitons les données que vous nous transmettez, et à qui elles sont communiquées.',
      // TODO: faire relire avant mise en ligne, et compléter chaque sous-traitant
      // réellement utilisé. Un transfert hors Union européenne doit être
      // mentionné, et un accord de sous-traitance récupéré auprès de chaque
      // prestataire.
      blocks: [
        {
          heading: 'Responsable du traitement',
          content:
            "Identité et coordonnées de l'éditeur du site, telles qu'indiquées dans les mentions légales. À compléter.",
        },
        {
          heading: 'Données collectées et finalité',
          content:
            'Lorsque vous réservez un rendez-vous, nous collectons votre nom, votre adresse e-mail, votre numéro de téléphone si vous le renseignez, et les informations que vous fournissez sur votre activité. Ces données servent uniquement à organiser et à préparer ce rendez-vous.',
        },
        {
          heading: 'Base légale',
          content:
            "Votre demande de rendez-vous constitue une démarche précontractuelle : le traitement repose sur l'exécution de mesures précontractuelles prises à votre demande. Pour notre propre prospection professionnelle, nous nous fondons sur l'intérêt légitime, avec un droit d'opposition rappelé dans chaque message.",
        },
        {
          heading: 'Durée de conservation',
          content:
            "Les demandes de rendez-vous sans suite sont supprimées au terme d'un délai à fixer (par exemple douze mois). Les données liées à une relation contractuelle suivent les durées légales de conservation applicables. À compléter.",
        },
        {
          heading: 'Destinataires et transferts hors Union européenne',
          content:
            "Notre prestataire de réservation d'agenda est établi aux États-Unis : les informations saisies dans le calendrier lui sont transmises. Nous utilisons également un service d'agenda, un hébergeur et un service d'envoi d'e-mails. Chacun doit être nommé ici, avec le pays d'établissement et l'accord de sous-traitance correspondant. À compléter.",
        },
        {
          heading: 'Vos droits',
          content:
            "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition, ainsi que du droit d'introduire une réclamation auprès de l'autorité de contrôle compétente. Pour les exercer, écrivez-nous à l'adresse indiquée dans les mentions légales.",
        },
        {
          heading: 'Cookies',
          content:
            "Ce site ne dépose aucun cookie de mesure d'audience ni de publicité. Le module de réservation est fourni par un tiers et n'est chargé qu'après un clic explicite de votre part sur la page de prise de rendez-vous : aucune requête ne part vers ce prestataire tant que vous ne l'avez pas demandé. Une fois chargé, il peut déposer ses propres cookies. À vérifier et à compléter une fois le module configuré.",
        },
      ],
    },
  },
};
