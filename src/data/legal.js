/**
 * Legal documents — CGV, mentions légales, politique de confidentialité.
 *
 * Trello [Site] dDTMyJRS : « CGV : revoir, retirer partie 4 SEPA »
 *   → the former Article 4 « Paiement par prélèvement SEPA » (and the SEPA
 *     mandate clauses that went with it) has been removed. The remaining
 *     articles are renumbered contiguously and the payment article now lists
 *     only the two methods kept in production: Stripe (card) and PayPal —
 *     see Trello [Site] XKwav4T8 « Maintenir stripe + PayPal ».
 *
 * Trello [Site] gxu0mvHn : the newsletter consent wording is duplicated in
 *   i18n/site.js (`consent.news`) and is still pending counsel's validation.
 *
 * ⚠️ Tokens written `[à compléter — …]` are company identifiers that are not
 * present anywhere in the repository or in the HTML artifacts. They are left
 * visible on purpose so they cannot ship unnoticed; do not invent them.
 *
 * Body blocks use the same tuple encoding as data/faq.js:
 *   ['p', html] · ['ul', [html]] · ['ol', [html]] · ['call', strong, rest]
 * French only — getLegal() falls back to fr for other locales.
 */

const COMPANY = 'My Implant Passport'
const ADDRESS = '83 boulevard Exelmans, 75016 Paris, France'
const EMAIL = 'info@myimplantpassport.com'

const cgv = {
  id: 'cgv',
  updated: '2026-07-23',
  draft: true,
  sections: [
    {
      id: 'art-1',
      title: 'Article 1 — Objet et champ d’application',
      body: [
        ['p', `Les présentes conditions générales de vente (ci-après « CGV ») régissent la souscription et l’utilisation du service <strong>${COMPANY}</strong>, plateforme en ligne de traçabilité des dispositifs médicaux implantables destinée aux chirurgiens-dentistes, centres dentaires et laboratoires de prothèses dentaires.`],
        ['p', 'Toute souscription à un abonnement emporte acceptation pleine et entière des présentes CGV. Elles prévalent sur tout autre document de l’Abonné, notamment ses conditions générales d’achat.'],
        ['p', 'Le service est réservé aux professionnels. Il ne s’adresse pas aux consommateurs au sens du Code de la consommation, à l’exception du droit de rétractation visé à l’article 6.'],
      ],
    },
    {
      id: 'art-2',
      title: 'Article 2 — Définitions',
      body: [
        ['ul', [
          '<strong>Éditeur</strong> : la société éditrice du service, désignée dans les mentions légales.',
          '<strong>Abonné</strong> : le professionnel de santé ou la personne morale ayant souscrit un abonnement.',
          '<strong>Service</strong> : la plateforme accessible en ligne, ses applications et ses interfaces de programmation (API).',
          '<strong>Patient</strong> : la personne physique bénéficiaire d’un dispositif implanté, disposant d’un accès gratuit en consultation à son passeport implantaire.',
          '<strong>Données</strong> : l’ensemble des informations saisies, importées ou générées par l’Abonné dans le Service.',
        ]],
      ],
    },
    {
      id: 'art-3',
      title: 'Article 3 — Souscription de l’abonnement',
      body: [
        ['p', 'La souscription s’effectue en ligne depuis le formulaire d’abonnement. L’Abonné sélectionne son profil (praticien, laboratoire de prothèse ou centre dentaire) puis la formule correspondante.'],
        ['p', 'L’Abonné renseigne les informations nécessaires à la facturation et à la vérification de sa qualité de professionnel :'],
        ['ul', [
          'pour les chirurgiens-dentistes : le <strong>numéro d’enregistrement à l’Ordre</strong>, saisi en format libre ;',
          'pour les laboratoires de prothèses et centres dentaires : le <strong>numéro SIRET</strong> à 14 chiffres ;',
          'le cas échéant, le numéro de TVA intracommunautaire permettant la facturation hors taxes au sein de l’Union européenne.',
        ]],
        ['p', 'L’abonnement est ferme dès validation du paiement. L’Éditeur adresse à l’Abonné une confirmation par courrier électronique ainsi que ses identifiants d’accès.'],
        ['p', 'L’Éditeur se réserve le droit de refuser une souscription en cas d’informations manifestement erronées, d’impayé antérieur ou d’impossibilité de vérifier la qualité de professionnel de santé du demandeur.'],
      ],
    },
    {
      id: 'art-4',
      title: 'Article 4 — Prix et modalités de paiement',
      body: [
        ['p', 'Les prix des abonnements sont indiqués sur la page Tarifs du site, en euros, par mois et par structure abonnée.'],
        ['p', 'Les tarifs sont affichés <strong>toutes taxes comprises (TTC)</strong> pour les Abonnés établis en France, et <strong>hors taxes (HT)</strong> pour les Abonnés établis dans le reste de l’Union européenne et hors Union européenne. La TVA applicable est déterminée au moment de la commande en fonction du pays d’établissement de l’Abonné et, le cas échéant, de la validité de son numéro de TVA intracommunautaire.'],
        ['p', 'Le règlement de l’abonnement s’effectue exclusivement par l’un des deux moyens de paiement suivants :'],
        ['ul', [
          '<strong>Carte bancaire</strong>, via le prestataire de paiement Stripe ;',
          '<strong>PayPal</strong>, via le compte PayPal de l’Abonné.',
        ]],
        ['call', 'Aucune coordonnée bancaire n’est conservée par l’Éditeur.', ' Les données de paiement sont collectées et traitées directement par Stripe ou PayPal, prestataires certifiés PCI-DSS, sur leurs propres infrastructures.'],
        ['p', 'L’abonnement est facturé mensuellement, par avance, à la date anniversaire de la souscription. Les factures sont mises à disposition de l’Abonné dans son espace client.'],
        ['p', 'En cas de défaut de paiement, l’Éditeur en informe l’Abonné par courrier électronique. À défaut de régularisation dans un délai de quinze (15) jours, l’accès au Service peut être suspendu, sans que cette suspension n’affecte la conservation des Données ni le droit d’accès des Patients à leur passeport implantaire.'],
        ['p', 'Conformément aux articles L. 441-10 et D. 441-5 du Code de commerce, tout retard de paiement entre professionnels donne lieu à des pénalités calculées au taux d’intérêt de la Banque centrale européenne majoré de dix (10) points, ainsi qu’à une indemnité forfaitaire pour frais de recouvrement de quarante (40) euros.'],
      ],
    },
    {
      id: 'art-5',
      title: 'Article 5 — Durée, reconduction et résiliation',
      body: [
        ['p', 'L’abonnement est souscrit pour une durée initiale d’un (1) mois. Il est reconduit tacitement par périodes successives d’un (1) mois, <strong>sans engagement de durée</strong>.'],
        ['p', 'L’Abonné peut résilier son abonnement à tout moment depuis son espace client ou par simple demande adressée à ' + EMAIL + '. La résiliation prend effet à l’échéance de la période mensuelle en cours ; aucun prorata n’est remboursé au titre de la période entamée.'],
        ['p', 'L’Éditeur peut résilier l’abonnement en cas de manquement grave de l’Abonné à ses obligations, après mise en demeure restée sans effet pendant trente (30) jours.'],
        ['call', 'Après résiliation :', ' l’Abonné dispose d’un délai de trente (30) jours pour exporter ses Données depuis le Service. Les passeports implantaires déjà remis aux Patients restent accessibles à ces derniers, conformément aux obligations de traçabilité issues du Décret n°2015-1171 et du règlement (UE) 2017/745.'],
      ],
    },
    {
      id: 'art-6',
      title: 'Article 6 — Droit de rétractation',
      body: [
        ['p', 'Conformément à l’article L. 221-3 du Code de la consommation, le professionnel employant cinq (5) salariés ou moins et souscrivant un service n’entrant pas dans le champ de son activité principale bénéficie d’un droit de rétractation de quatorze (14) jours à compter de la souscription.'],
        ['p', 'L’Abonné souhaitant exercer ce droit en informe l’Éditeur par courrier électronique à ' + EMAIL + ' avant l’expiration de ce délai. Le remboursement intervient dans les quatorze (14) jours suivant la réception de la demande, par le même moyen de paiement que celui utilisé lors de la souscription.'],
      ],
    },
    {
      id: 'art-7',
      title: 'Article 7 — Accès au Service et disponibilité',
      body: [
        ['p', 'Le Service est accessible vingt-quatre heures sur vingt-quatre, sept jours sur sept, sous réserve des opérations de maintenance et des cas de force majeure.'],
        ['p', 'L’Éditeur s’engage à un taux de disponibilité mensuel de 99,5 %, hors maintenances planifiées annoncées au moins quarante-huit (48) heures à l’avance et réalisées, dans la mesure du possible, en dehors des heures ouvrées.'],
        ['p', 'L’Abonné est responsable de la confidentialité de ses identifiants et de tout usage effectué au moyen de ceux-ci. Il informe sans délai l’Éditeur de toute utilisation non autorisée.'],
      ],
    },
    {
      id: 'art-8',
      title: 'Article 8 — Obligations de l’Abonné',
      body: [
        ['p', 'L’Abonné s’engage à :'],
        ['ul', [
          'garantir l’exactitude des informations saisies dans le Service, notamment les références, numéros de lot et identifiants uniques (UDI) des dispositifs implantés ;',
          'n’utiliser le Service que dans le cadre de son activité professionnelle et dans le respect de la réglementation applicable ;',
          'informer ses Patients de l’existence du passeport implantaire numérique et des modalités d’accès à celui-ci ;',
          'ne pas tenter d’accéder au Service par un moyen autre que les interfaces mises à disposition, ni d’en extraire massivement le contenu.',
        ]],
        ['p', 'L’Éditeur ne saurait être tenu responsable de l’inexactitude des Données saisies par l’Abonné ni des conséquences qui en résulteraient sur le plan sanitaire ou médico-légal.'],
      ],
    },
    {
      id: 'art-9',
      title: 'Article 9 — Données personnelles et hébergement',
      body: [
        ['p', 'Les Données de santé traitées dans le cadre du Service sont hébergées en France, auprès d’un hébergeur agréé « Hébergeur de Données de Santé » (HDS) au sens de l’article L. 1111-8 du Code de la santé publique.'],
        ['p', 'Dans le cadre du traitement des Données de ses Patients, l’Abonné agit en qualité de <strong>responsable de traitement</strong> et l’Éditeur en qualité de <strong>sous-traitant</strong> au sens de l’article 28 du règlement (UE) 2016/679 (RGPD). Les conditions de cette sous-traitance sont détaillées dans la politique de confidentialité et, le cas échéant, dans un accord de sous-traitance distinct.'],
        ['p', 'Chaque partie s’engage à mettre en œuvre les mesures techniques et organisationnelles appropriées afin de garantir la sécurité, l’intégrité et la confidentialité des Données.'],
      ],
    },
    {
      id: 'art-10',
      title: 'Article 10 — Propriété intellectuelle',
      body: [
        ['p', `Le Service, sa structure, ses interfaces, ses bases de données et ses composants logiciels demeurent la propriété exclusive de l’Éditeur. L’abonnement confère à l’Abonné un droit d’usage personnel, non exclusif et non cessible, pour la durée de l’abonnement.`],
        ['p', 'Les Données saisies par l’Abonné demeurent sa propriété. L’Abonné concède à l’Éditeur les droits strictement nécessaires à l’hébergement, au traitement et à la restitution de ces Données dans le cadre de l’exécution du Service.'],
        ['p', `Les marques, logos et éléments graphiques ${COMPANY} ne peuvent être reproduits sans autorisation écrite préalable.`],
      ],
    },
    {
      id: 'art-11',
      title: 'Article 11 — Responsabilité',
      body: [
        ['p', 'Le Service constitue un outil de traçabilité et d’archivage. Il ne se substitue en aucun cas au jugement clinique du praticien ni aux obligations légales lui incombant à titre personnel.'],
        ['p', 'La responsabilité de l’Éditeur, toutes causes confondues, est limitée au montant des sommes effectivement versées par l’Abonné au titre des douze (12) mois précédant le fait générateur.'],
        ['p', 'L’Éditeur ne saurait être tenu responsable des dommages indirects, tels que perte d’exploitation, perte de chiffre d’affaires ou atteinte à l’image.'],
      ],
    },
    {
      id: 'art-12',
      title: 'Article 12 — Force majeure',
      body: [
        ['p', 'Aucune des parties ne pourra être tenue responsable d’un manquement à ses obligations résultant d’un cas de force majeure au sens de l’article 1218 du Code civil.'],
        ['p', 'Si l’événement de force majeure se prolonge au-delà de trente (30) jours, chaque partie pourra résilier le contrat de plein droit, sans indemnité.'],
      ],
    },
    {
      id: 'art-13',
      title: 'Article 13 — Modification des présentes conditions',
      body: [
        ['p', 'L’Éditeur peut modifier les présentes CGV. Toute modification substantielle est notifiée à l’Abonné par courrier électronique au moins trente (30) jours avant son entrée en vigueur.'],
        ['p', 'À défaut de résiliation par l’Abonné avant cette date, les nouvelles conditions sont réputées acceptées.'],
      ],
    },
    {
      id: 'art-14',
      title: 'Article 14 — Droit applicable et règlement des litiges',
      body: [
        ['p', 'Les présentes CGV sont soumises au droit français.'],
        ['p', `En cas de différend, les parties s’efforceront de trouver une solution amiable. À défaut d’accord dans un délai de soixante (60) jours à compter de la première notification écrite, le litige sera porté devant les tribunaux compétents de Paris.`],
        ['p', `Toute réclamation peut être adressée à ${EMAIL} ou par courrier à ${ADDRESS}.`],
      ],
    },
  ],
}

const mentions = {
  id: 'mentions-legales',
  updated: '2026-07-23',
  draft: true,
  sections: [
    {
      id: 'ml-editeur',
      title: 'Éditeur du site',
      body: [
        ['p', `Le site myimplantpassport.com est édité par ${COMPANY}.`],
        ['ul', [
          `Siège social : ${ADDRESS}`,
          'Forme juridique et capital social : [à compléter — forme sociale et capital]',
          'RCS : [à compléter — ville et numéro d’immatriculation]',
          'N° SIRET : [à compléter]',
          'N° de TVA intracommunautaire : [à compléter]',
          `Courrier électronique : ${EMAIL}`,
        ]],
      ],
    },
    {
      id: 'ml-publication',
      title: 'Directeur de la publication',
      body: [
        ['p', 'Directeur de la publication : [à compléter — nom et qualité du représentant légal].'],
      ],
    },
    {
      id: 'ml-hebergeur',
      title: 'Hébergement',
      body: [
        ['p', 'Le site vitrine est hébergé par : [à compléter — dénomination, adresse et téléphone de l’hébergeur].'],
        ['p', 'Les données de santé traitées par la plateforme sont hébergées en France par un hébergeur agréé <strong>Hébergeur de Données de Santé (HDS)</strong> : [à compléter — dénomination et numéro d’agrément].'],
      ],
    },
    {
      id: 'ml-pi',
      title: 'Propriété intellectuelle',
      body: [
        ['p', `L’ensemble des contenus du site — textes, illustrations, interfaces, logos et marques — est protégé par le droit de la propriété intellectuelle et demeure la propriété de ${COMPANY} ou de ses partenaires.`],
        ['p', 'Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite.'],
      ],
    },
    {
      id: 'ml-liens',
      title: 'Liens hypertextes',
      body: [
        ['p', 'Le site peut contenir des liens vers des sites tiers. L’Éditeur n’exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.'],
      ],
    },
  ],
}

const confidentialite = {
  id: 'confidentialite',
  updated: '2026-07-23',
  draft: true,
  sections: [
    {
      id: 'pc-responsable',
      title: 'Responsable du traitement',
      body: [
        ['p', `Pour les données collectées via le présent site vitrine (formulaire de contact, formulaire de souscription, inscription aux actualités), le responsable de traitement est ${COMPANY}, ${ADDRESS}.`],
        ['p', 'Pour les données de santé traitées dans la plateforme, le responsable de traitement est le professionnel de santé abonné ; l’Éditeur intervient en qualité de sous-traitant au sens de l’article 28 du RGPD.'],
      ],
    },
    {
      id: 'pc-donnees',
      title: 'Données collectées et finalités',
      body: [
        ['ul', [
          '<strong>Formulaire de contact</strong> : nom, cabinet ou structure, e-mail, téléphone, objet et message — pour traiter votre demande. Base légale : intérêt légitime.',
          '<strong>Formulaire de souscription</strong> : identité, coordonnées, structure, adresse de facturation, numéro d’enregistrement à l’Ordre ou SIRET, numéro de TVA — pour conclure et exécuter le contrat. Base légale : exécution du contrat et obligation légale (facturation, vérification de la qualité de professionnel de santé).',
          '<strong>Actualités MIP</strong> : e-mail et prénom — pour vous adresser nos communications. Base légale : consentement, recueilli par une case à cocher distincte et non pré-cochée.',
        ]],
      ],
    },
    {
      id: 'pc-destinataires',
      title: 'Destinataires',
      body: [
        ['p', 'Les données sont destinées aux équipes internes habilitées et, pour les seules finalités concernées, aux prestataires suivants :'],
        ['ul', [
          '<strong>Stripe</strong> et <strong>PayPal</strong> — traitement des paiements ; ces prestataires collectent directement les coordonnées bancaires, qui ne transitent pas par nos serveurs ;',
          'l’hébergeur agréé HDS, pour les données de santé ;',
          'notre prestataire d’envoi d’e-mails, pour les actualités.',
        ]],
        ['p', 'Aucune donnée n’est vendue ni cédée à des tiers à des fins publicitaires.'],
      ],
    },
    {
      id: 'pc-durees',
      title: 'Durées de conservation',
      body: [
        ['ul', [
          'Demandes de contact : trois (3) ans à compter du dernier échange.',
          'Données contractuelles et pièces de facturation : dix (10) ans, conformément aux obligations comptables.',
          'Consentement aux actualités : jusqu’au retrait du consentement, puis trois (3) ans à titre de preuve.',
          'Données de santé : selon les durées légales de conservation applicables au dossier du patient.',
        ]],
      ],
    },
    {
      id: 'pc-droits',
      title: 'Vos droits',
      body: [
        ['p', 'Vous disposez des droits d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité, ainsi que du droit de retirer votre consentement à tout moment.'],
        ['p', `Ces droits s’exercent par courrier électronique à ${EMAIL} ou par courrier à ${ADDRESS}. Une réponse vous est apportée dans un délai maximal d’un (1) mois.`],
        ['call', 'Réclamation :', ' vous pouvez introduire une réclamation auprès de la Commission nationale de l’informatique et des libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.'],
      ],
    },
    {
      id: 'pc-cookies',
      title: 'Cookies et traceurs',
      body: [
        ['p', 'Le site vitrine n’utilise aucun cookie publicitaire ni traceur de mesure d’audience tiers.'],
        ['p', 'Seul un stockage local strictement nécessaire est employé, pour mémoriser votre choix de langue et votre préférence d’affichage des tarifs (HT ou TTC). Ces informations restent sur votre appareil et ne sont transmises à aucun serveur.'],
      ],
    },
  ],
}

const documents = { cgv, 'mentions-legales': mentions, confidentialite }

export function getLegal(id) {
  return documents[id] ?? null
}
