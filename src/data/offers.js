/**
 * Product-sheet copy, one entry per commercial target.
 *
 * Trello [Site] VMyYd5Rz : « Fiche produit par tarif et par cible :
 *   praticien / labo de prothèse / centre dentaire »
 *
 * Prices and plan membership live in data/pricing.js — this file only carries
 * the editorial content. French only; getOffer() falls back to fr.
 */

const fr = {
  praticien: {
    lead: 'Vous posez des implants et vous êtes seul responsable, devant vos patients comme devant l’ANSM, de la traçabilité de chaque dispositif. MIP transforme cette obligation en un geste de trois secondes au fauteuil.',
    needs: [
      'Remettre à chaque patient un passeport implantaire conforme, sans que vous ou votre équipe y passiez du temps.',
      'Retrouver en quelques secondes tous les patients porteurs d’un lot rappelé par le fabricant.',
      'Prouver, en cas de litige, quel dispositif a été posé, quand, et avec quelles caractéristiques.',
      'Suivre votre stock d’implants sans tableur parallèle ni rupture au dernier moment.',
    ],
    included: [
      'Scan QR de la boîte d’implant : marque, référence, lot et UDI enregistrés automatiquement.',
      'Passeport implantaire généré et mis à disposition du patient à vie, gratuitement.',
      'Historique patient complet avec pièces jointes PDF (radios, comptes rendus).',
      'Matériovigilance : liste nominative des patients concernés par un lot, en un clic.',
      'Suivi du stock et alertes de péremption.',
      'Partage sécurisé d’un dossier ou d’un acte avec un confrère ou votre laboratoire de prothèse.',
    ],
    compliance: ['Décret n°2015-1171', 'Règlement (UE) 2017/745 (MDR)', 'RGPD', 'Hébergement HDS en France'],
    note: 'La formule Praticien couvre un cabinet jusqu’à 249 patients ; au-delà, la formule Praticien + lève la limite et inclut l’interconnexion API.',
  },

  laboratoire: {
    lead: 'Votre responsabilité de fabricant de dispositif sur mesure ne s’arrête pas à la livraison. MIP relie votre laboratoire au cabinet prescripteur et rend la traçabilité prothétique aussi simple que la traçabilité implantaire.',
    needs: [
      'Émettre et archiver un certificat de conformité pour chaque pièce prothétique livrée.',
      'Tracer les matériaux et les lots utilisés, du bloc usiné à la pose au fauteuil.',
      'Échanger les données avec le cabinet prescripteur sans ressaisir ce qu’il a déjà saisi.',
      'Répondre à une demande de matériovigilance sans reprendre douze mois de bons de commande.',
    ],
    included: [
      'Traçabilité prothétique complète, du matériau à la pièce livrée.',
      'Certificat de conformité généré et joint automatiquement au dossier.',
      'Échange de données bidirectionnel avec le cabinet prescripteur.',
      'Connexion API à votre logiciel de laboratoire — aucune double saisie.',
      'Matériovigilance en 1 clic sur les lots de matériaux.',
      'Historique consultable par le praticien comme par le patient.',
    ],
    compliance: ['Règlement (UE) 2017/745 (MDR)', 'Dispositifs sur mesure — Annexe XIII', 'RGPD', 'Hébergement HDS en France'],
    note: 'Une seule formule couvre le laboratoire, quel que soit le nombre de prescripteurs raccordés.',
  },

  'centre-dentaire': {
    lead: 'Plusieurs praticiens, parfois plusieurs sites, et une seule responsabilité juridique : la vôtre. MIP centralise la traçabilité de toute la structure sans imposer un nouveau logiciel à chaque fauteuil.',
    needs: [
      'Garantir que chaque praticien du centre respecte la même procédure de traçabilité.',
      'Consolider l’activité implantaire de tous les praticiens dans un tableau de bord unique.',
      'Gérer les entrées et sorties de praticiens sans perdre l’historique des actes.',
      'Produire, sur demande, un rapport d’activité par praticien, par site ou par marque.',
    ],
    included: [
      'Tableau de bord centralisé sur l’ensemble des praticiens du centre.',
      'Comptes praticiens individuels avec droits différenciés.',
      'Rapports consolidés exportables par praticien, site, marque, référence ou lot.',
      'Matériovigilance à l’échelle de la structure entière.',
      'Interconnexion API avec votre logiciel de gestion de centre.',
      'Support dédié et onboarding accompagné des équipes.',
    ],
    compliance: ['Décret n°2015-1171', 'Règlement (UE) 2017/745 (MDR)', 'RGPD', 'Hébergement HDS en France'],
    note: 'La formule Centre dentaire couvre jusqu’à 15 praticiens ; Centre dentaire + lève la limite et ajoute la gestion multi-sites.',
  },
}

const offers = { fr }

export function getOffer(lang, slug) {
  return (offers[lang] ?? offers.fr)[slug] ?? null
}
