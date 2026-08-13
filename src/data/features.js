/**
 * Feature-page content, extracted from `mip_features.html`.
 *
 * The artifact ships French copy only, so `fr` is the single locale defined
 * here; `getFeatures()` falls back to it for any other language. Add an `en`
 * / `es` key with the same shape to localise this page.
 *
 * Trello « A faire » tickets ([Page Fonctionnalités]) applied here:
 *  - Bannière verte : les 4 chips (« dans l'ovale ») ont été retirées.
 *  - Réordonnancement : 01 scan · 02 double accès · 03 stock · 04 matériovigilance
 *    · 05 interconnexion · bloc final rapports (dénuméroté, `num: null` — la
 *    numérotation s'arrête à 05).
 *  - `visual: null` retire le visuel/mock-up d'un bloc (matério, interconnexion,
 *    rapports). `noSubscribe: true` retire le bouton « Souscrire » du bloc.
 */
const fr = {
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
    { id: 'acces', label: 'Accès patient' },
    { id: 'stock', label: 'Gestion des stocks' },
    { id: 'materio', label: 'Matériovigilance' },
    { id: 'integration', label: 'Intégrations' },
    { id: 'rapports', label: 'Rapports' },
  ],
  blocks: [
    {
      // Trello [Page Fonct.] « F01 — image réelle » : EN ATTENTE de la capture PNG
      // de la fiche patient (app SaaS). Pour l'intégrer, déposer l'image dans
      // `public/` (ex. public/f01-fiche-patient.png, ~2:3 portrait, largeur ≥ 640px)
      // puis remplacer `visual: 'scan'` par `visual: 'f01-image'` et gérer ce nom
      // dans FeatureVisuals.jsx via un <img src="/f01-fiche-patient.png" …/>.
      // Le mock `ScanVisual` reste affiché tant que la capture n'est pas fournie.
      id: 'scan',
      visual: 'scan',
      num: 'Fonctionnalité 01',
      title: 'Traçabilité au scan,\nen quelques secondes',
      desc: "Fini la saisie manuelle fastidieuse. Scannez le QR code ou le datamatrix sur la boîte d'implant : la marque, la référence, le numéro de lot, le diamètre et la longueur sont enregistrés automatiquement sur la fiche du patient concerné.",
      badge: { tone: 'legal', text: '⚖️ Conformité Décret n°2015-1171 garantie' },
      points: [
        "Base de données de plusieurs milliers de références d'implants intégrée",
        'Enregistrement en moins de 5 secondes par implant posé',
        'Ajout de PDF (compte-rendu, radio, certificat, traçabilité papier) directement dans le dossier',
        'Historique complet et chronologique par patient',
        'Accessible depuis smartphone, tablette ou ordinateur',
      ],
    },
    {
      id: 'acces',
      visual: 'acces',
      alt: true,
      reverse: true,
      num: 'Fonctionnalité 02',
      title: 'Passeport patient &\npartage confrères',
      desc: "Chaque patient dispose d'un passeport implantaire numérique accessible gratuitement, à vie, depuis n'importe quel appareil. En cas de besoin, partagez les données avec un confrère ou un spécialiste en un simple QR code.",
      noSubscribe: true,
      points: [
        'Accès patient gratuit, sans limite de durée',
        'Données consultables depuis smartphone, tablette ou PC',
        'Partage sécurisé par QR code avec un confrère en 1 clic',
        "Le praticien contrôle les droits d'accès à tout moment",
        'Obligation légale de remise du passeport automatiquement remplie',
        'Partage sécurisé du passeport implantaire par QR code, par le praticien et le patient',
      ],
    },
    {
      id: 'stock',
      visual: 'stock',
      num: 'Fonctionnalité 03',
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
      visual: null,
      alt: true,
      reverse: true,
      num: 'Fonctionnalité 04',
      title: 'Rappels produits gérés\nen 1 clic',
      desc: "Un fabricant signale un défaut sur un lot d'implants ? Grâce à MIP, identifiez en quelques secondes les patients concernés dans votre cabinet. Ce qui prenait une journée entière se règle en moins de deux minutes.",
      badge: { tone: 'risk', text: '⚠️ Sans MIP : 4h en moyenne pour retrouver les dossiers concernés' },
      points: [
        'Recherche instantanée par numéro de lot, marque ou référence',
        'Historique complet de chaque dispositif implanté',
      ],
    },
    {
      id: 'integration',
      visual: null,
      num: 'Fonctionnalité 05',
      title: "S'intègre à votre\nlogiciel actuel",
      desc: 'MIP ne remplace pas votre logiciel de gestion de cabinet — il s’y connecte. Grâce à notre API ouverte, les données circulent dans les deux sens : ce que vous saisissez dans MIP est visible dans votre PMS, et inversement.',
      callout: {
        strong: 'Aucun changement de workflow.',
        text: ' Votre secrétariat continue à travailler comme avant. MIP s’ajoute en couche de traçabilité, invisible et automatique.',
      },
      points: [
        'Connexion API à votre logiciel de gestion de cabinet',
        'Synchronisation bidirectionnelle des données patient',
        'Aucune double saisie',
        'Contactez-nous pour savoir si votre logiciel est partenaire',
      ],
    },
    {
      id: 'rapports',
      visual: null,
      alt: true,
      reverse: true,
      num: null,
      title: "Rapports d'activité\nsur mesure",
      desc: 'Pilotez votre activité implantaire avec des données précises. Filtrez, analysez, exportez — par marque, référence, lot, taille, diamètre ou période. Un tableau de bord clair pour prendre les bonnes décisions.',
      noSubscribe: true,
      points: [
        'Vue synthétique de votre activité implantaire par période',
        'Filtres multiples : marque, référence, lot, taille, diamètre',
        'Export PDF et Excel en un clic',
        'Suivi des implants par praticien (multi-praticiens)',
        'Données exploitables pour vos audits et bilans annuels',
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
    text: 'Sans engagement. Opérationnel en 30 minutes. Votre traçabilité est entre de bonnes mains.',
    primary: 'Souscrire maintenant',
    secondary: 'Demander une démo',
    trust: [],
  },
  subscribe: 'Souscrire',
}

const features = { fr }

export function getFeatures(lang) {
  return features[lang] ?? features.fr
}
