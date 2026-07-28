/**
 * Feature-page content, extracted from `mip_features.html`.
 *
 * The artifact ships French copy only, so `fr` is the single locale defined
 * here; `getFeatures()` falls back to it for any other language. Add an `en`
 * / `es` key with the same shape to localise this page.
 */
const fr = {
  chips: ['⚖️ Décret 2015-1171', '🇪🇺 Règlement MDR', '⏱️ 30 min d’onboarding', '🇫🇷 Hébergé en France'],
  intro: [
    { icon: 'scan', title: 'Scan instantané', text: 'Un QR code ou datamatrix suffit pour enregistrer tout un implant' },
    { icon: 'file', title: 'Dossier complet', text: 'Historique chronologique, PDF joints, données implantaires sur une seule fiche' },
    { icon: 'cloud', title: 'Accessible partout', text: 'Cloud français, disponible depuis n’importe quel appareil, à tout moment' },
  ],
  stats: [
    { value: '3', unit: 's', label: 'pour retrouver un dossier patient' },
    { value: '30', unit: 'min', label: 'd’onboarding pour toute l’équipe' },
    { value: '1', unit: 'clic', label: 'pour identifier les patients d’un rappel produit' },
    { value: '100', unit: '%', label: 'conforme Décret 2015-1171 et MDR' },
  ],
  jump: [
    { id: 'scan', label: 'Scan & traçabilité' },
    { id: 'stock', label: 'Gestion des stocks' },
    { id: 'materio', label: 'Matériovigilance' },
    { id: 'rapports', label: 'Rapports' },
    { id: 'acces', label: 'Accès patient' },
    { id: 'integration', label: 'Intégrations' },
  ],
  blocks: [
    {
      id: 'scan',
      visual: 'scan',
      num: 'Fonctionnalité 01',
      title: 'Traçabilité au scan,\nen quelques secondes',
      desc: "Fini la saisie manuelle fastidieuse. Scannez le QR code ou le datamatrix sur la boîte d'implant : la marque, la référence, le numéro de lot, le diamètre et la longueur sont enregistrés automatiquement sur la fiche du patient concerné.",
      badge: { tone: 'legal', text: '⚖️ Conformité Décret n°2015-1171 garantie' },
      points: [
        "Base de données de plusieurs milliers de références d'implants intégrée",
        'Enregistrement en moins de 5 secondes par implant posé',
        'Ajout de PDF (compte-rendu, radio, certificat) directement dans le dossier',
        'Historique complet et chronologique par patient',
        'Accessible depuis smartphone, tablette ou ordinateur',
      ],
    },
    {
      id: 'stock',
      visual: 'stock',
      alt: true,
      reverse: true,
      num: 'Fonctionnalité 02',
      title: 'Stocks suivis\nen temps réel',
      desc: 'À chaque implant posé, votre stock se met à jour automatiquement. MIP vous alerte avant la rupture, anticipe vos besoins selon votre activité et vous suggère les commandes au bon moment.',
      badge: { tone: 'time', text: '⏱️ Économisez 1h à 2h par semaine sur la gestion de stock' },
      points: [
        'Décrément automatique du stock à chaque pose',
        'Alertes de stock bas configurables par référence',
        'Détection des implants proches de leur date de péremption',
        "Suggestions de commande intelligentes basées sur votre rythme d'activité",
        'Filtrage par marque, référence, diamètre, taille',
      ],
    },
    {
      id: 'materio',
      visual: 'materio',
      num: 'Fonctionnalité 03',
      title: 'Rappels produits gérés\nen 1 clic',
      desc: "Un fabricant signale un défaut sur un lot d'implants ? En quelques secondes, MIP identifie tous les patients concernés dans votre cabinet. Ce qui prenait une journée entière se règle en moins de deux minutes.",
      badge: { tone: 'risk', text: '⚠️ Sans MIP : 4h en moyenne pour retrouver les dossiers concernés' },
      points: [
        'Recherche instantanée par numéro de lot, marque ou référence',
        'Liste des patients affectés exportable en 1 clic',
        'Historique complet de chaque dispositif implanté',
        'Traçabilité incontestable en cas de contrôle ANSM ou de litige',
        'Conformité aux exigences du règlement MDR européen',
      ],
      callout: {
        strong: 'Ce que vos confrères disent :',
        text: " « Un rappel produit en février. Grâce à MIP, j'ai identifié les 3 patients concernés en moins de 2 minutes. Sans ça, j'aurais passé une journée à chercher. » — Dr. Benali, Bordeaux",
      },
    },
    {
      id: 'rapports',
      visual: 'rapports',
      alt: true,
      reverse: true,
      num: 'Fonctionnalité 04',
      title: "Rapports d'activité\nsur mesure",
      desc: 'Pilotez votre activité implantaire avec des données précises. Filtrez, analysez, exportez — par marque, référence, lot, taille, diamètre ou période. Un tableau de bord clair pour prendre les bonnes décisions.',
      points: [
        'Vue synthétique de votre activité implantaire par période',
        'Filtres multiples : marque, référence, lot, taille, diamètre',
        'Export PDF et Excel en un clic',
        'Suivi des implants par praticien (multi-praticiens)',
        'Données exploitables pour vos audits et bilans annuels',
      ],
    },
    {
      id: 'acces',
      visual: 'acces',
      num: 'Fonctionnalité 05',
      title: 'Passeport patient &\npartage confrères',
      desc: "Chaque patient dispose d'un passeport implantaire numérique accessible gratuitement, à vie, depuis n'importe quel appareil. En cas de besoin, partagez les données avec un confrère ou un spécialiste en un simple QR code.",
      points: [
        'Accès patient gratuit, sans limite de durée',
        'Données consultables depuis smartphone, tablette ou PC',
        'Partage sécurisé par QR code avec un confrère en 1 clic',
        "Le praticien contrôle les droits d'accès à tout moment",
        'Obligation légale de remise du passeport automatiquement remplie',
      ],
    },
    {
      id: 'integration',
      visual: 'integration',
      alt: true,
      reverse: true,
      num: 'Fonctionnalité 06',
      title: "S'intègre à votre\nlogiciel actuel",
      desc: 'MIP ne remplace pas votre logiciel de gestion de cabinet — il s’y connecte. Grâce à notre API ouverte, les données circulent dans les deux sens : ce que vous saisissez dans MIP est visible dans votre PMS, et inversement.',
      callout: {
        strong: 'Aucun changement de workflow.',
        text: ' Votre secrétariat continue à travailler comme avant. MIP s’ajoute en couche de traçabilité, invisible et automatique.',
      },
      points: [
        'Connexion API à WeClever, Logos, Veasy, Julie Solutions et plus',
        'Synchronisation bidirectionnelle des données patient',
        'Aucune double saisie',
        'Votre logiciel non listé ? Contactez-nous — intégration sur demande',
      ],
    },
  ],
  chain: {
    label: 'La chaîne implantaire connectée',
    nodes: ['Fournisseur d’implant', 'My Implant Passport', 'Chirurgien-dentiste', 'Labo de prothèse', 'Patient'],
  },
  cta: {
    tag: 'Prêt à démarrer',
    title: 'Toutes ces fonctionnalités,\ndès 65 € / mois',
    text: 'Sans engagement. Sans carte bancaire. Opérationnel en 30 minutes. Votre traçabilité est entre de bonnes mains.',
    primary: 'Souscrire maintenant',
    secondary: 'Demander une démo',
    trust: ['⚖️ Décret 2015-1171', '🇪🇺 Règlement MDR', '🇫🇷 Hébergé en France', '🔒 RGPD', '📅 Sans engagement'],
  },
  subscribe: 'Souscrire',
}

const features = { fr }

export function getFeatures(lang) {
  return features[lang] ?? features.fr
}
