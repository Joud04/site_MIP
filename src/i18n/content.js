// Bilingual content store. FR is the original copy (verbatim from the live site);
// EN is a faithful translation. Default language = FR.

export const content = {
  fr: {
    meta: {
      brand: 'My Implant Passport',
      brandShort: 'MIP',
      tagline: 'Passeport implantaire digital',
    },
    nav: {
      home: 'Accueil',
      team: "L'équipe",
      subscribe: 'Souscrire',
      faq: 'FAQ',
      login: 'Connexion',
      cta: 'Je souscris',
    },
    home: {
      hero: {
        eyebrow: 'Traçabilité implantaire · RGPD · HDS',
        title: ['Traçabilité implantaire', 'digitalisée, fiable', 'et sécurisée.'],
        lead:
          "Découvrez My Implant Passport, une plateforme numérique innovante pour un suivi implantaire en temps réel, fiable et sécurisé.",
        sub:
          "À destination des patients et des professionnels de santé, notre solution vous accompagne tout au long du parcours d'implantologie.",
        ctaPrimary: 'Demander une démonstration',
        ctaSecondary: 'Découvrir la plateforme',
        stats: [
          { value: 'Milliers', label: 'de références implants' },
          { value: '1 scan', label: 'pour tout enregistrer' },
          { value: '100%', label: 'gratuit pour les patients' },
        ],
        cardTitle: 'PASSPORT PATIENT',
        cardField: 'Implant',
        badge: 'Conforme · Décret N°2015-1171',
      },
      intro: {
        eyebrow: 'My Implant Passport',
        title: 'Une solution unique de suivi patient',
        body:
          "À destination des patients et professionnels de santé, notre plateforme facilite et fiabilise le suivi implantaire en quelques clics. Patients, praticiens, opérateurs ou prothésistes peuvent renseigner et consulter les informations implantaires et supra-implantaires posées en bouche.",
        legal:
          'Notre solution répond aux obligations légales de remise au patient du passeport implantaire — Décret N°2015-1171 du 22 septembre 2015.',
        highlights: [
          'Les informations sont accessibles et consultables en ligne, sans limite de temps.',
          'Un environnement cloud sécurisé, hébergé sur des serveurs certifiés HDS en France.',
        ],
      },
      features: {
        eyebrow: 'Simplifier le suivi des données',
        title: 'Tout votre flux de traçabilité, au même endroit',
        items: [
          {
            title: 'Intégration des données ultra rapide',
            body:
              'Scannez, enregistrez et accédez instantanément à toutes vos informations implantaires. En un seul scan du QR code, le dispositif est sauvegardé sur la fiche patient.',
          },
          {
            title: 'Interconnexion avec vos logiciels',
            body:
              'Grâce à une API, nous connectons My Implant Passport à vos logiciels dentaires ou de prothèse : les données enregistrées sont consultables dans les deux environnements.',
          },
          {
            title: 'Analyse de votre activité',
            body:
              "Extraction de données précises et rapports filtrables (marque, référence, lot, taille, diamètre). En matériovigilance, extrayez en un clic les dispositifs concernés.",
          },
          {
            title: 'Traçabilité prothétique',
            body:
              "Permet aux laboratoires de prothèses d'intégrer la traçabilité prothétique et le certificat de conformité au dossier patient.",
          },
        ],
      },
      pillars: {
        eyebrow: 'Fiabiliser et automatiser',
        title: 'Fiabiliser et automatiser la traçabilité',
        items: [
          {
            n: '01',
            title: 'Des données centralisées',
            body:
              'Un environnement cloud sécurisé où patients et acteurs de la chaîne implantaire accèdent à la traçabilité des implants et de la prothèse implanto-portée. Chronologie et actes antérieurs réunis grâce aux PDF du dossier patient.',
          },
          {
            n: '02',
            title: 'Accessible partout, tout le temps',
            body:
              "Les données sont accessibles gratuitement, partout et en tout temps pour les patients. Pour les professionnels, le suivi est disponible sur l'application et sur vos logiciels de gestion.",
          },
          {
            n: '03',
            title: 'Une économie de temps',
            body:
              "Notre base contient plusieurs milliers de références d'implants. En un seul scan du QR code de la boîte, toutes les propriétés du dispositif sont enregistrées.",
          },
          {
            n: '04',
            title: 'Un double accès, patient et praticien',
            body:
              'Patients et praticiens transmettent les informations à un confrère via un QR code. En un clic, le suivi est téléchargé et partagé en toute sécurité.',
          },
        ],
      },
      benefits: {
        title: 'Pensé pour le quotidien des soignants',
        items: [
          'Application responsive',
          'Hébergé en France',
          'Simple et fiable',
          'Abonnement mensuel évolutif',
          "Conforme à l'obligation légale",
          'Gratuit pour les patients',
        ],
      },
      missionVision: {
        eyebrow: 'Notre raison d’être',
        mission: {
          title: 'Mission',
          body:
            "Pérenniser le suivi du passeport implantaire en le digitalisant, en facilitant l'importation et la transmission des données auprès de l'ensemble des acteurs de santé et du patient.",
        },
        vision: {
          title: 'Vision',
          body:
            "Accompagner les professionnels de santé et laboratoires à rendre la donnée plus accessible, pour optimiser le parcours de soins et faciliter la prise de décision des praticiens.",
        },
      },
      cta: {
        eyebrow: 'Améliorez votre suivi implantaire',
        title: 'Faites évoluer votre traçabilité dès aujourd’hui',
        body:
          'Découvrez comment notre plateforme peut améliorer la gestion de votre traçabilité implantaire et prothétique.',
        button: 'Demander une démonstration',
      },
      form: {
        eyebrow: 'Demander une démonstration',
        title: 'Vous souhaitez tester la solution ? Rencontrons-nous.',
        fields: {
          firstName: 'Prénom',
          lastName: 'Nom de famille',
          email: 'E-mail',
          phone: 'Téléphone',
          company: 'Société',
          role: 'Fonction',
        },
        required: 'requis',
        submit: 'Envoyer',
        success: 'Merci ! Votre demande a bien été envoyée. Nous vous recontactons rapidement.',
      },
    },
    team: {
      eyebrow: "L'équipe",
      title: 'Des experts au service de votre traçabilité digitalisée',
      lead:
        'Une équipe pluridisciplinaire — implantologie, juridique, technologie et finance — réunie autour d’un même objectif : sécuriser la donnée de santé.',
      members: [
        { name: 'Elias Khoury', role: 'CEO, implantologue' },
        { name: 'Flor Khoury', role: 'CCO, experte commerciale' },
        { name: 'Miriame Laïchi', role: 'Avocate, experte juridique' },
        { name: 'Elie Salhab', role: 'Avocat, expert juridique' },
        { name: 'Naji Sarkis', role: 'CTO, expert informatique' },
        { name: 'Gladys Mouwakdié', role: 'CFO, experte financière' },
      ],
    },
    subscribe: {
      eyebrow: 'Souscrire',
      title: 'Rejoignez-nous',
      lead: "La souscription vous offre un accès à la plateforme MIP selon l'offre choisie.",
      plans: [
        {
          name: 'Patient',
          price: 'Gratuit',
          period: 'à vie',
          featured: false,
          tagline: 'Pour tous les patients, sans condition.',
          features: [
            'Passeport implantaire numérique',
            'Accès en ligne sans limite de temps',
            'Partage par QR code',
            'Données protégées (RGPD · HDS)',
          ],
          cta: 'Créer mon passeport',
        },
        {
          name: 'Praticien',
          price: 'Mensuel',
          period: 'évolutif',
          featured: true,
          tagline: 'Cabinets dentaires et implantologues.',
          features: [
            'Intégration ultra-rapide par scan QR',
            'Interconnexion API avec vos logiciels',
            'Rapports & analyse d’activité',
            'Outils de matériovigilance',
            'Support dédié',
          ],
          cta: 'Je souscris',
        },
        {
          name: 'Laboratoire',
          price: 'Sur mesure',
          period: 'devis',
          featured: false,
          tagline: 'Laboratoires de prothèses.',
          features: [
            'Traçabilité prothétique',
            'Certificat de conformité',
            'Échange de données sécurisé',
            'Intégration multi-sites',
          ],
          cta: 'Nous contacter',
        },
      ],
      note: 'Gratuit pour les patients · Abonnement mensuel évolutif pour les professionnels.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions fréquemment posées',
      lead:
        "Que vous soyez patient, professionnel de santé ou établissement médical, retrouvez des réponses claires sur le fonctionnement de la plateforme, la gestion des données et la sécurité.",
      items: [
        {
          q: "Qu'est-ce que My Implant Passport ?",
          a: 'Une plateforme digitale qui fournit un passeport implantaire numérique. Il contient les informations essentielles sur les implants dentaires posés, garantissant la traçabilité et la sécurité des soins.',
        },
        {
          q: 'Pourquoi un passeport implantaire est-il nécessaire ?',
          a: "C'est une obligation légale (Règlement UE 2017/745, en vigueur depuis le 26 mai 2021 ; décret n°2015-1171 en France). Il assure la traçabilité des implants et permet de réagir vite en cas de rappel ou de problème de santé.",
        },
        {
          q: 'Quelles informations contient le passeport implantaire ?',
          a: "La nature et les caractéristiques techniques de l'implant (marque, numéro de lot), les coordonnées du fabricant, et des indications pour le suivi médical du patient.",
        },
        {
          q: 'Comment mes données personnelles sont-elles protégées ?',
          a: 'My Implant Passport respecte strictement le RGPD. Vos données sont stockées sur des serveurs certifiés HDS en France, ne sont jamais commercialisées et restent accessibles uniquement avec votre consentement explicite.',
        },
        {
          q: 'Puis-je gérer mes données personnelles ?',
          a: 'Oui : consulter, rectifier ou supprimer vos données, en demander une copie, et clôturer votre compte à tout moment.',
        },
        {
          q: 'Qui a accès à mon passeport implantaire ?',
          a: "Le patient consulte ses informations à tout moment. Le praticien autorisé n'accède qu'aux données de ses propres patients. Les laboratoires n'ont aucun accès aux données personnelles.",
        },
        {
          q: "Que se passe-t-il en cas d'urgence médicale ?",
          a: 'Votre passeport digitalisé permet à tout praticien de connaître les références de votre implant, améliorant votre prise en charge.',
        },
        {
          q: 'Quelles sont les obligations légales des praticiens ?',
          a: "Les chirurgiens-dentistes doivent fournir un passeport implantaire pour chaque dispositif implanté (article L.1111-2 du Code de la santé publique). MIP facilite le respect de cette obligation.",
        },
        {
          q: 'La plateforme est-elle gratuite pour les patients ?',
          a: 'My Implant Passport est entièrement gratuit pour les patients, et le restera.',
        },
        {
          q: 'My Implant Passport est-il conforme à la réglementation ?',
          a: 'La plateforme est conforme aux normes du RGPD et enregistrée auprès de la CNIL.',
        },
      ],
      help: { title: 'Vous ne trouvez pas votre réponse ?', body: 'Contactez-nous directement, nous répondons rapidement.', cta: 'Nous écrire' },
    },
    footer: {
      blurb: 'La traçabilité implantaire digitalisée, fiable et sécurisée — pour les patients et les professionnels de santé.',
      navTitle: 'Navigation',
      legalTitle: 'Informations légales',
      contactTitle: 'Contact',
      legal: [
        'Mentions légales',
        'Conditions générales',
        'Propriété intellectuelle',
        'Politique de gestion des données personnelles',
        'Politique en matière de cookies',
      ],
      follow: 'Suivez-nous',
      rights: 'Tous droits réservés.',
      compliance: 'RGPD · CNIL · Hébergement HDS en France',
    },
  },

  en: {
    meta: {
      brand: 'My Implant Passport',
      brandShort: 'MIP',
      tagline: 'Digital implant passport',
    },
    nav: {
      home: 'Home',
      team: 'Team',
      subscribe: 'Subscribe',
      faq: 'FAQ',
      login: 'Log in',
      cta: 'Subscribe',
    },
    home: {
      hero: {
        eyebrow: 'Implant traceability · GDPR · HDS',
        title: ['Implant traceability,', 'digital, reliable', 'and secure.'],
        lead:
          'Meet My Implant Passport, an innovative digital platform for real-time, reliable and secure implant tracking.',
        sub:
          'Built for patients and healthcare professionals, our solution supports you throughout the entire implantology journey.',
        ctaPrimary: 'Request a demo',
        ctaSecondary: 'Explore the platform',
        stats: [
          { value: 'Thousands', label: 'of implant references' },
          { value: '1 scan', label: 'to record everything' },
          { value: '100%', label: 'free for patients' },
        ],
        cardTitle: 'PATIENT PASSPORT',
        cardField: 'Implant',
        badge: 'Compliant · Decree N°2015-1171',
      },
      intro: {
        eyebrow: 'My Implant Passport',
        title: 'A single source of truth for patient follow-up',
        body:
          'For patients and healthcare professionals alike, our platform makes implant tracking simpler and more reliable in just a few clicks. Patients, practitioners, operators and prosthetists can record and consult implant and supra-implant data.',
        legal:
          'Our solution meets the legal obligation to provide patients with an implant passport — Decree N°2015-1171 of 22 September 2015.',
        highlights: [
          'Information is available and consultable online, with no time limit.',
          'A secure cloud environment, hosted on HDS-certified servers in France.',
        ],
      },
      features: {
        eyebrow: 'Simplify data tracking',
        title: 'Your entire traceability flow, in one place',
        items: [
          {
            title: 'Ultra-fast data capture',
            body:
              'Scan, save and instantly access all your implant data. A single QR-code scan saves the device to the patient record.',
          },
          {
            title: 'Interconnection with your software',
            body:
              'Through an API, we connect My Implant Passport to your dental or prosthetic software: recorded data is visible in both environments.',
          },
          {
            title: 'Activity analytics',
            body:
              'Precise data extraction and filterable reports (brand, reference, batch, size, diameter). For materiovigilance, extract affected devices in one click.',
          },
          {
            title: 'Prosthetic traceability',
            body:
              'Lets prosthetic laboratories add prosthetic traceability and the certificate of conformity to the patient record.',
          },
        ],
      },
      pillars: {
        eyebrow: 'Reliable & automated',
        title: 'Make traceability reliable and automatic',
        items: [
          {
            n: '01',
            title: 'Centralised data',
            body:
              'A secure cloud where patients and the implant chain access traceability of implants and implant-borne prosthetics. Timeline and prior procedures gathered via PDFs in the patient record.',
          },
          {
            n: '02',
            title: 'Available anywhere, anytime',
            body:
              'Data is free, available anywhere and at any time for patients. For professionals, follow-up is available in the app and in your practice-management software.',
          },
          {
            n: '03',
            title: 'A real time-saver',
            body:
              'Our database holds thousands of implant references. A single scan of the box QR code records all the device properties.',
          },
          {
            n: '04',
            title: 'Dual access, patient and practitioner',
            body:
              'Patients and practitioners share information with a colleague via a QR code. In one click the record is downloaded and securely shared.',
          },
        ],
      },
      benefits: {
        title: 'Designed for everyday clinical practice',
        items: [
          'Responsive app',
          'Hosted in France',
          'Simple and reliable',
          'Scalable monthly subscription',
          'Legally compliant',
          'Free for patients',
        ],
      },
      missionVision: {
        eyebrow: 'Our purpose',
        mission: {
          title: 'Mission',
          body:
            'To sustain implant-passport follow-up by digitising it, and by making data import and sharing easier across all healthcare stakeholders and the patient.',
        },
        vision: {
          title: 'Vision',
          body:
            'To help healthcare professionals and laboratories make data more accessible — optimising the care pathway and supporting practitioners’ decisions.',
        },
      },
      cta: {
        eyebrow: 'Improve your implant follow-up',
        title: 'Upgrade your traceability today',
        body:
          'See how our platform can improve the management of your implant and prosthetic traceability.',
        button: 'Request a demo',
      },
      form: {
        eyebrow: 'Request a demo',
        title: 'Want to try the solution? Let’s meet.',
        fields: {
          firstName: 'First name',
          lastName: 'Last name',
          email: 'E-mail',
          phone: 'Phone',
          company: 'Company',
          role: 'Role',
        },
        required: 'required',
        submit: 'Send',
        success: 'Thank you! Your request has been sent. We’ll get back to you shortly.',
      },
    },
    team: {
      eyebrow: 'The team',
      title: 'Experts dedicated to your digital traceability',
      lead:
        'A multidisciplinary team — implantology, legal, technology and finance — united around one goal: securing health data.',
      members: [
        { name: 'Elias Khoury', role: 'CEO, implantologist' },
        { name: 'Flor Khoury', role: 'CCO, commercial expert' },
        { name: 'Miriame Laïchi', role: 'Lawyer, legal expert' },
        { name: 'Elie Salhab', role: 'Lawyer, legal expert' },
        { name: 'Naji Sarkis', role: 'CTO, technology expert' },
        { name: 'Gladys Mouwakdié', role: 'CFO, finance expert' },
      ],
    },
    subscribe: {
      eyebrow: 'Subscribe',
      title: 'Join us',
      lead: 'Subscribing gives you access to the MIP platform based on the plan you choose.',
      plans: [
        {
          name: 'Patient',
          price: 'Free',
          period: 'forever',
          featured: false,
          tagline: 'For every patient, no strings attached.',
          features: [
            'Digital implant passport',
            'Online access with no time limit',
            'Share via QR code',
            'Protected data (GDPR · HDS)',
          ],
          cta: 'Create my passport',
        },
        {
          name: 'Practitioner',
          price: 'Monthly',
          period: 'scalable',
          featured: true,
          tagline: 'Dental practices and implantologists.',
          features: [
            'Ultra-fast QR-scan capture',
            'API interconnection with your software',
            'Reports & activity analytics',
            'Materiovigilance tools',
            'Dedicated support',
          ],
          cta: 'Subscribe',
        },
        {
          name: 'Laboratory',
          price: 'Custom',
          period: 'quote',
          featured: false,
          tagline: 'Prosthetic laboratories.',
          features: [
            'Prosthetic traceability',
            'Certificate of conformity',
            'Secure data exchange',
            'Multi-site integration',
          ],
          cta: 'Contact us',
        },
      ],
      note: 'Free for patients · Scalable monthly subscription for professionals.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      lead:
        'Whether you are a patient, a healthcare professional or a medical institution, find clear answers about how the platform works, data management and security.',
      items: [
        {
          q: 'What is My Implant Passport?',
          a: 'A digital platform that provides a digital implant passport. It holds the essential information about dental implants placed, ensuring traceability and care safety.',
        },
        {
          q: 'Why is an implant passport necessary?',
          a: 'It is a legal obligation (EU Regulation 2017/745, in force since 26 May 2021; Decree n°2015-1171 in France). It ensures implant traceability and enables a fast response to recalls or health issues.',
        },
        {
          q: 'What information does the implant passport contain?',
          a: 'The nature and technical characteristics of the implant (brand, batch number), the manufacturer’s contact details, and guidance for the patient’s medical follow-up.',
        },
        {
          q: 'How is my personal data protected?',
          a: 'My Implant Passport strictly complies with the GDPR. Your data is stored on HDS-certified servers in France, is never sold, and is accessible only with your explicit consent.',
        },
        {
          q: 'Can I manage my personal data?',
          a: 'Yes: consult, rectify or delete your data, request a copy, and close your account at any time.',
        },
        {
          q: 'Who has access to my implant passport?',
          a: 'The patient can consult their information at any time. An authorised practitioner only accesses their own patients’ data. Laboratories have no access to personal data.',
        },
        {
          q: 'What happens in a medical emergency?',
          a: 'Your digital passport lets any practitioner know your implant references, improving your care.',
        },
        {
          q: 'What are practitioners’ legal obligations?',
          a: 'Dentists must provide an implant passport for every implanted device (article L.1111-2 of the French Public Health Code). MIP makes meeting this obligation easy.',
        },
        {
          q: 'Is the platform free for patients?',
          a: 'My Implant Passport is entirely free for patients, and always will be.',
        },
        {
          q: 'Is My Implant Passport regulation-compliant?',
          a: 'The platform complies with GDPR standards and is registered with the CNIL.',
        },
      ],
      help: { title: 'Can’t find your answer?', body: 'Contact us directly — we respond quickly.', cta: 'Write to us' },
    },
    footer: {
      blurb: 'Digital implant traceability — reliable and secure, for patients and healthcare professionals alike.',
      navTitle: 'Navigation',
      legalTitle: 'Legal',
      contactTitle: 'Contact',
      legal: [
        'Legal notice',
        'Terms & conditions',
        'Intellectual property',
        'Personal data policy',
        'Cookie policy',
      ],
      follow: 'Follow us',
      rights: 'All rights reserved.',
      compliance: 'GDPR · CNIL · HDS hosting in France',
    },
  },
}

export const EMAIL = 'INFO@MYIMPLANTPASSPORT.COM'
