/**
 * FAQ content, extracted from `mip_faq.html` (6 sections, 28 questions).
 *
 * Answer bodies are tuples so the renderer stays dumb:
 *   ['p',   '<text>']
 *   ['ul',  ['<item>', …]]           unordered list
 *   ['ol',  ['<item>', …]]           ordered list
 *   ['call','<strong>', '<rest>']    highlighted callout
 *   ['link','<href>',   '<label>']   inline CTA link
 *
 * `<strong>` is allowed inside text fragments and rendered through <Rich>.
 * French only — the artifact ships no other locale; getFaq() falls back to fr.
 */
const CONTACT = 'https://www.myimplantpassport.com/nous-contacter'

const fr = [
  {
    id: 'sec-legal',
    icon: '⚖️',
    title: 'Réglementation & conformité',
    items: [
      {
        q: "Qu'est-ce que le passeport implantaire et est-il obligatoire ?",
        tag: { tone: 'legal', text: '⚖️ Base légale : Décret n°2015-1171 du 22 septembre 2015' },
        body: [
          ['p', "Le passeport implantaire est un document obligatoire que chaque chirurgien-dentiste doit remettre à son patient après la pose d'un implant. Il contient l'ensemble des informations relatives aux dispositifs médicaux implantés : marque, référence, numéro de lot, date de pose, praticien, et caractéristiques techniques."],
          ['p', "Le <strong>Décret n°2015-1171</strong> impose cette remise au patient. En cas de contrôle par les autorités sanitaires ou de litige, l'absence de passeport peut engager la responsabilité du praticien."],
          ['call', 'Ce que fait MIP :', " dès que vous scannez la boîte d'implant et enregistrez l'acte, le passeport est généré automatiquement et mis à disposition du patient en ligne, à vie, gratuitement. Votre obligation légale est remplie sans action supplémentaire."],
        ],
      },
      {
        q: "Qu'est-ce que le Règlement MDR et qu'implique-t-il pour ma pratique ?",
        tag: { tone: 'legal', text: '⚖️ Règlement UE 2017/745 — en vigueur' },
        body: [
          ['p', 'Le Règlement européen sur les dispositifs médicaux (MDR — Medical Device Regulation) renforce les exigences de traçabilité pour tous les dispositifs médicaux implantables, dont les implants dentaires.'],
          ['p', 'Concrètement, il impose aux praticiens de pouvoir :'],
          ['ul', [
            'Identifier précisément chaque dispositif implanté (UDI — Unique Device Identifier)',
            'Retrouver rapidement tous les patients concernés en cas de rappel produit',
            'Conserver ces données de manière sécurisée et accessible pendant une durée minimale',
          ]],
          ['p', "Les contrôles se renforcent progressivement. Les praticiens qui n'ont pas mis en place une traçabilité numérique fiable s'exposent à des sanctions administratives et à une mise en cause de leur responsabilité."],
          ['call', 'My Implant Passport', ' est conçu pour répondre directement aux exigences MDR : traçabilité UDI, historique horodaté, export en 1 clic pour les autorités.'],
        ],
      },
      {
        q: "Que se passe-t-il en cas de rappel produit d'un implant que j'ai posé ?",
        tag: { tone: 'warning', text: '⚠️ Matériovigilance — obligation réglementaire' },
        body: [
          ['p', 'En cas de signal de sécurité émis par un fabricant (défaut de fabrication, problème de stérilisation, alerte sanitaire), vous êtes légalement tenu d’identifier et de contacter tous les patients qui ont reçu l’implant concerné.'],
          ['p', 'Sans traçabilité numérique, cette démarche implique de fouiller dans des archives papier ou des fichiers Excel épars — ce qui peut prendre <strong>une journée entière</strong> et générer des erreurs.'],
          ['call', 'Avec MIP :', ' saisissez le numéro de lot du rappel dans le moteur de recherche. En quelques secondes, vous obtenez la liste complète des patients concernés, exportable en PDF pour les contacter immédiatement.'],
        ],
      },
      {
        q: 'MIP couvre-t-il aussi la traçabilité des prothèses implanto-portées ?',
        body: [
          ['p', 'Oui. My Implant Passport permet également aux <strong>laboratoires de prothèses dentaires</strong> d’intégrer la traçabilité prothétique complète, incluant le certificat de conformité requis par la réglementation.'],
          ['p', 'Les données circulent entre le cabinet prescripteur et le laboratoire via notre API, sans double saisie. Le dossier patient contient ainsi la chaîne complète : implant + prothèse implanto-portée.'],
          ['link', '/fonctionnalites', 'Voir la fonctionnalité laboratoire →'],
        ],
      },
      {
        q: 'En cas de contrôle ANSM ou de litige, comment MIP me protège-t-il ?',
        body: [
          ['p', 'My Implant Passport génère un historique horodaté et inaltérable de chaque acte implantaire. Chaque entrée est datée, signée électroniquement et conservée dans un environnement cloud sécurisé hébergé en France.'],
          ['p', 'En cas de contrôle ou de mise en cause juridique, vous pouvez exporter en quelques clics :'],
          ['ul', [
            'Le passeport implantaire complet du patient concerné',
            'L’ensemble de vos dossiers sur une période donnée',
            'Un rapport filtré par lot, marque ou référence d’implant',
          ]],
          ['call', 'Une traçabilité numérique horodatée', ' est considérablement plus solide juridiquement qu’un carnet papier ou un fichier Excel dans un contexte de litige ou d’inspection.'],
        ],
      },
    ],
  },
  {
    id: 'sec-solution',
    icon: '🦷',
    title: 'La solution MIP',
    items: [
      {
        q: "Comment fonctionne concrètement le scan d'un implant ?",
        tag: { tone: 'tip', text: '💡 Moins de 10 secondes par implant' },
        body: [
          ['p', 'Chaque boîte d’implant comporte un QR code ou un datamatrix qui encode les informations du fabricant : marque, référence, numéro de lot, diamètre, longueur, date de stérilisation.'],
          ['p', 'Avec My Implant Passport, le processus est le suivant :'],
          ['ol', [
            'Ouvrez MIP sur votre smartphone, tablette ou ordinateur',
            'Sélectionnez ou créez le dossier patient',
            'Scannez le QR code ou le datamatrix sur la boîte d’implant',
            'Toutes les données sont importées et enregistrées automatiquement',
            'Le passeport patient est mis à jour instantanément',
          ]],
          ['p', 'Notre base de données contient plusieurs milliers de références d’implants des principaux fabricants (Straumann, Nobel, Zimmer, Dentsply, etc.). Si un implant n’est pas reconnu, vous pouvez saisir les informations manuellement en moins d’une minute.'],
        ],
      },
      {
        q: 'Le patient a-t-il accès à son passeport implantaire ?',
        body: [
          ['p', 'Oui, et cet accès est <strong>entièrement gratuit pour le patient</strong>, sans limite de durée. Dès que vous enregistrez un implant sur son dossier, il reçoit un accès sécurisé à son passeport numérique, consultable depuis n’importe quel appareil.'],
          ['p', 'Le patient peut :'],
          ['ul', [
            'Consulter ses données implantaires à tout moment',
            'Télécharger son passeport en PDF',
            'Le partager avec un autre praticien (confrère, spécialiste) via un QR code sécurisé',
          ]],
          ['call', 'En cas de déménagement,', ' de changement de praticien ou d’urgence dentaire à l’étranger, votre patient dispose de toutes ses informations implantaires sur son téléphone. Un vrai avantage concurrentiel pour votre cabinet.'],
        ],
      },
      {
        q: 'Puis-je ajouter des documents (radios, comptes-rendus) dans le dossier patient ?',
        body: [
          ['p', 'Oui. MIP vous permet de joindre des fichiers PDF directement dans le dossier patient : compte-rendu opératoire, radiographies pré et post-opératoires, ordonnances, bons de travail de laboratoire, etc.'],
          ['p', 'Ces documents sont stockés de manière sécurisée dans le cloud et accessibles à tout moment depuis votre interface ou celle du patient, selon les droits que vous avez définis.'],
        ],
      },
      {
        q: "Comment partager les données d'un patient avec un confrère ?",
        body: [
          ['p', 'En un clic, vous générez un QR code sécurisé contenant les données implantaires du patient. Votre confrère (orthodontiste, chirurgien maxillo-facial, autre implantologiste) peut le scanner depuis son smartphone pour accéder immédiatement au dossier.'],
          ['p', 'Vous contrôlez entièrement les droits d’accès : vous pouvez définir une durée de validité du partage et les données accessibles. Aucune création de compte n’est requise de la part du confrère.'],
          ['call', 'Cas typique :', ' un patient vous consulte en urgence avec un implant posé par un autre praticien. En scannant le QR code du patient, vous avez accès en secondes à toutes les informations de l’implant précédent.'],
        ],
      },
      {
        q: 'MIP fonctionne-t-il pour les centres dentaires multi-praticiens ?',
        body: [
          ['p', 'Oui, My Implant Passport est pensé pour les structures multi-praticiens. Les plans <strong>Centre dentaire</strong> (jusqu’à 15 praticiens) et <strong>Centre dentaire +</strong> (praticiens illimités) offrent :'],
          ['ul', [
            'Un tableau de bord centralisé par établissement',
            'Un suivi des actes par praticien',
            'Des rapports d’activité consolidés sur l’ensemble du centre',
            'La gestion des droits d’accès par utilisateur',
            'Une interconnexion avec votre logiciel de gestion de centre',
          ]],
          ['link', '/#tarifs', 'Voir les tarifs Centre dentaire →'],
        ],
      },
      {
        q: 'MIP est-il accessible sur smartphone et tablette ?',
        body: [
          ['p', 'Oui. My Implant Passport est une application web responsive, accessible depuis n’importe quel navigateur sur smartphone, tablette ou ordinateur — aucune installation requise.'],
          ['p', 'L’interface est conçue pour être utilisée au bloc opératoire ou au fauteuil : le scan de la boîte d’implant se fait directement depuis l’appareil photo de votre smartphone ou tablette. Les données sont synchronisées en temps réel sur tous vos appareils.'],
        ],
      },
    ],
  },
  {
    id: 'sec-technique',
    icon: '🔗',
    title: 'Intégrations & technique',
    items: [
      {
        q: 'Est-ce compatible avec mon logiciel de gestion de cabinet ?',
        tag: { tone: 'tip', text: '💡 Aucun changement de workflow nécessaire' },
        body: [
          ['p', 'My Implant Passport se connecte à votre logiciel existant via une <strong>API ouverte</strong> — il ne le remplace pas, il s’y ajoute. Les données implantaires saisies dans MIP sont automatiquement visibles dans votre PMS, et inversement.'],
          ['p', 'Logiciels actuellement compatibles :'],
          ['ul', [
            '<strong>WeClever</strong> — intégration native disponible',
            '<strong>Logos</strong> — intégration disponible',
            '<strong>Veasy</strong> — intégration disponible',
            '<strong>Julie Solutions</strong> — intégration disponible',
          ]],
          ['p', 'Votre logiciel n’est pas dans la liste ? Contactez-nous : nous étudions chaque demande d’intégration et développons régulièrement de nouveaux connecteurs.'],
          ['link', CONTACT, 'Nous contacter pour votre logiciel →'],
        ],
      },
      {
        q: "Comment se passe l'intégration avec mon logiciel actuel ?",
        body: [
          ['p', 'La connexion est initiée lors de votre onboarding et guidée pas à pas par notre équipe. Pour les logiciels déjà compatibles, l’intégration prend généralement <strong>moins d’une heure</strong>.'],
          ['p', 'Notre équipe technique se charge de la configuration et vous accompagne jusqu’à la validation complète. Vous n’avez pas besoin de compétences informatiques particulières.'],
          ['call', 'Une fois connecté,', ' la synchronisation est automatique et bidirectionnelle : zéro double saisie pour votre secrétariat.'],
        ],
      },
      {
        q: 'Faut-il installer un logiciel ou une application ?',
        body: [
          ['p', 'Non. My Implant Passport est une solution 100% web. Vous y accédez depuis n’importe quel navigateur (Chrome, Safari, Firefox, Edge) sur n’importe quel appareil, sans installation ni mise à jour manuelle.'],
          ['p', 'Toutes les mises à jour sont déployées automatiquement par notre équipe et incluses dans votre abonnement. Vous bénéficiez toujours de la dernière version sans aucune action de votre part.'],
        ],
      },
      {
        q: 'MIP fonctionne-t-il sans connexion internet ?',
        body: [
          ['p', 'My Implant Passport est une application cloud qui nécessite une connexion internet pour enregistrer et synchroniser les données en temps réel. Une connexion 4G ou WiFi standard est suffisante.'],
          ['p', 'Dans les environnements avec une connectivité limitée, vous pouvez pré-charger les dossiers patients avant la consultation. Les données saisies hors ligne seront synchronisées dès la reconnexion.'],
        ],
      },
      {
        q: 'Puis-je exporter mes données si je résilie mon abonnement ?',
        body: [
          ['p', 'Oui, absolument. Vos données vous appartiennent. En cas de résiliation, vous disposez d’un délai pour exporter l’intégralité de vos données au format PDF et CSV, incluant tous les dossiers patients, les historiques d’implants et les documents joints.'],
          ['p', 'Nous ne pratiquons aucune rétention de données et nous nous engageons à faciliter la portabilité conformément au RGPD.'],
        ],
      },
    ],
  },
  {
    id: 'sec-securite',
    icon: '🔒',
    title: 'Données & sécurité',
    items: [
      {
        q: 'Où sont hébergées les données de mes patients ?',
        tag: { tone: 'legal', text: '🇫🇷 Hébergement en France — souveraineté des données' },
        body: [
          ['p', 'Toutes les données sont hébergées <strong>en France</strong>, sur une infrastructure sécurisée. Nous appliquons une politique stricte de souveraineté des données : vos données de patients ne quittent jamais le territoire français et ne sont jamais transférées vers des serveurs hors UE.'],
          ['p', 'L’infrastructure est dimensionnée pour garantir une disponibilité de 99,9% et intègre des sauvegardes automatiques quotidiennes.'],
        ],
      },
      {
        q: 'MIP est-il conforme au RGPD ?',
        body: [
          ['p', 'Oui, My Implant Passport est entièrement conforme au <strong>Règlement Général sur la Protection des Données (RGPD)</strong>. Concrètement :'],
          ['ul', [
            'Toutes les données sont chiffrées au repos et en transit (TLS 1.3)',
            'L’accès aux données est contrôlé par des droits utilisateurs stricts',
            'Les patients peuvent demander la suppression de leurs données à tout moment',
            'Vous pouvez exporter vos données à tout moment (portabilité)',
            'Nos sous-traitants sont tous situés en UE',
          ]],
          ['p', 'En tant que chirurgien-dentiste, vous êtes responsable du traitement des données de vos patients. MIP agit en qualité de sous-traitant et s’engage contractuellement à respecter vos obligations RGPD via un DPA (Data Processing Agreement).'],
        ],
      },
      {
        q: 'Qui a accès aux données de mes patients dans MIP ?',
        body: [
          ['p', 'Vous seul contrôlez les accès. Par défaut :'],
          ['ul', [
            '<strong>Vous et vos collaborateurs</strong> avez accès à tous les dossiers selon les droits que vous définissez',
            '<strong>Le patient</strong> a accès à son propre dossier, uniquement aux données qui le concernent',
            '<strong>Un confrère</strong> ne peut accéder à un dossier que si vous lui avez envoyé un QR code de partage, avec une durée de validité que vous définissez',
          ]],
          ['p', 'L’équipe My Implant Passport n’a pas accès au contenu de vos dossiers patients. Nos accès techniques sont limités à la maintenance de l’infrastructure et sont tracés.'],
        ],
      },
      {
        q: 'Que se passe-t-il si je perds mon téléphone ou mon ordinateur ?',
        body: [
          ['p', 'Aucune donnée n’est stockée localement sur votre appareil. Tout est dans le cloud, protégé par votre identifiant et mot de passe. En cas de perte ou de vol, il vous suffit de :'],
          ['ol', [
            'Changer votre mot de passe depuis un autre appareil',
            'Révoquer les sessions actives depuis votre espace de gestion',
          ]],
          ['p', 'Toutes vos données sont intactes et accessibles depuis n’importe quel autre appareil. Nous recommandons d’activer l’authentification à deux facteurs (2FA) pour renforcer la sécurité de votre compte.'],
        ],
      },
    ],
  },
  {
    id: 'sec-tarifs',
    icon: '💳',
    title: 'Tarifs & abonnement',
    items: [
      {
        q: 'Quels sont les tarifs de My Implant Passport ?',
        body: [
          ['p', 'My Implant Passport propose 5 formules d’abonnement mensuel sans engagement :'],
          ['ul', [
            '<strong>Praticien — 65 €/mois</strong> : cabinet individuel, jusqu’à 249 patients suivis',
            '<strong>Praticien + — 90 €/mois</strong> : patients illimités, interconnexion API, rapports avancés',
            '<strong>Laboratoire de prothèse — 65 €/mois</strong> : traçabilité prothétique, certificat de conformité',
            '<strong>Centre dentaire — 130 €/mois</strong> : multi-praticiens jusqu’à 15, tableau de bord centralisé',
            '<strong>Centre dentaire + — 200 €/mois</strong> : praticiens illimités, multi-sites',
          ]],
          ['p', 'Tous les abonnements sont mensuels, sans engagement et résiliables à tout moment.'],
          ['link', '/#tarifs', 'Voir le détail des formules →'],
        ],
      },
      {
        q: 'Y a-t-il un engagement minimum ou des frais de résiliation ?',
        body: [
          ['p', 'Non. My Implant Passport fonctionne sur un modèle d’abonnement mensuel <strong>sans engagement</strong>. Vous pouvez résilier à tout moment, sans préavis et sans frais de résiliation.'],
          ['p', 'En cas de résiliation, votre accès est maintenu jusqu’à la fin de la période facturée en cours, et vous pouvez exporter l’intégralité de vos données avant la clôture.'],
        ],
      },
      {
        q: "L'accès patient est-il facturé en supplément ?",
        body: [
          ['p', '<strong>Non.</strong> L’accès patient est entièrement gratuit, pour tous les patients, sans limite de nombre, sans limite de durée. C’est un engagement fort de My Implant Passport : le patient doit toujours pouvoir accéder à ses données de santé gratuitement.'],
          ['call', 'Le coût de l’abonnement', ' ne concerne que l’accès praticien (enregistrement des données, rapports, gestion du stock, etc.).'],
        ],
      },
      {
        q: "Puis-je changer de formule en cours d'abonnement ?",
        body: [
          ['p', 'Oui. Vous pouvez passer à une formule supérieure ou inférieure à tout moment depuis votre espace de gestion. Le changement est effectif immédiatement pour une montée en gamme, et au renouvellement mensuel suivant pour une descente.'],
          ['p', 'Aucun frais de changement de formule n’est appliqué.'],
        ],
      },
      {
        q: 'Est-ce rentable pour un cabinet qui pose peu d’implants ?',
        body: [
          ['p', 'Oui, et pour plusieurs raisons :'],
          ['ul', [
            '<strong>Protection juridique :</strong> un seul litige lié à une mauvaise traçabilité peut coûter plusieurs années d’abonnement MIP.',
            '<strong>Temps gagné :</strong> même pour 20 implants par mois, la suppression de la saisie manuelle représente plusieurs heures économisées.',
            '<strong>Conformité légale :</strong> l’obligation de remise du passeport implantaire s’applique quelle que soit la fréquence de pose.',
            '<strong>Image professionnelle :</strong> proposer un suivi numérique à vos patients est un avantage concurrentiel réel.',
          ]],
          ['call', 'Pour les cabinets à faible volume,', ' la formule <strong>Praticien à 65 €/mois</strong> (moins de 2,20 €/jour) couvre l’ensemble des besoins de traçabilité.'],
        ],
      },
    ],
  },
  {
    id: 'sec-onboarding',
    icon: '🚀',
    title: 'Prise en main & support',
    items: [
      {
        q: 'Combien de temps faut-il pour être opérationnel ?',
        tag: { tone: 'tip', text: '💡 Opérationnel dès le premier jour' },
        body: [
          ['p', 'L’onboarding complet (création du compte, configuration du cabinet, intégration avec votre logiciel, formation de l’équipe) prend <strong>moins de 30 minutes</strong>.'],
          ['p', 'Le déroulé type :'],
          ['ol', [
            '<strong>5 min</strong> — Création de votre compte et paramétrage du cabinet',
            '<strong>10 min</strong> — Connexion à votre logiciel de gestion (si applicable)',
            '<strong>10 min</strong> — Prise en main de l’interface avec votre secrétariat',
            '<strong>5 min</strong> — Premier scan test pour valider l’installation',
          ]],
          ['p', 'Notre équipe est disponible pour vous accompagner tout au long de ce processus.'],
        ],
      },
      {
        q: 'Mon secrétariat doit-il être formé ?',
        body: [
          ['p', 'MIP est conçu pour être <strong>utilisé par du personnel non technique</strong>, y compris le secrétariat sans formation informatique particulière. Les actions courantes sont accessibles en 2 à 3 clics.'],
          ['p', 'Pour aller plus loin, nous proposons :'],
          ['ul', [
            'Des <strong>webinaires mensuels gratuits</strong> pour découvrir les nouvelles fonctionnalités',
            'Une <strong>base de connaissances</strong> avec des tutoriels vidéo et guides écrits',
            'Un <strong>support par email</strong> répondant sous 24h (prioritaire sur les plans Pro et Centre)',
          ]],
        ],
      },
      {
        q: 'Puis-je tester MIP avant de souscrire ?',
        body: [
          ['p', 'Oui. Deux options s’offrent à vous :'],
          ['ul', [
            '<strong>Demander une démonstration personnalisée</strong> avec notre équipe via le formulaire de contact — sans engagement et sans carte bancaire.',
            '<strong>Souscrire directement</strong> à la formule de votre choix et bénéficier de notre accompagnement à l’onboarding.',
          ]],
          ['link', CONTACT, 'Demander une démonstration →'],
        ],
      },
    ],
  },
]

const faq = { fr }

export function getFaq(lang) {
  return faq[lang] ?? faq.fr
}
