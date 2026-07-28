/**
 * Events & webinar archive.
 *
 * Trello [Site] N6pqKxqO : « Enregistrer les webinaires et les archiver sur le site »
 * Trello [Site] wj2euMsi : « Page événement du 8 juillet : elle affiche
 *   "Réunion Zoom" — mettre en cohérence avec le dispositif réel (Kmeet) et le
 *   titre retenu » → every session below runs on <strong>Kmeet</strong>; no
 *   event references Zoom.
 *
 * Upcoming vs. archive is derived from `date` at render time, so a past session
 * moves into the replay list on its own — nothing to edit on the day after.
 *
 * `replayUrl: null` renders « Replay bientôt disponible ». Paste the recording
 * URL to turn the card into an active « Voir le replay » link. The URLs are not
 * in the repository, so none are guessed here.
 *
 * French only — getEvents() falls back to fr for other locales.
 */

const fr = [
  {
    id: 'ansm-2026-09',
    date: '2026-09-16T18:30:00',
    title: 'Rentrée MDR : préparer un contrôle ANSM sereinement',
    desc: 'Quels documents sont réellement exigés, sous quel délai, et comment les produire depuis MIP. Cas pratiques et questions ouvertes.',
    speaker: 'Dr. Laurent, implantologiste · Équipe MIP',
    platform: 'Kmeet',
    duration: '45 min',
    audience: 'Chirurgiens-dentistes & centres dentaires',
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'multisite-2026-10',
    date: '2026-10-08T18:30:00',
    title: 'Centres dentaires : piloter la traçabilité sur plusieurs sites',
    desc: 'Tableau de bord consolidé, droits par praticien, rapports par site : organiser la traçabilité d’un groupe sans alourdir le quotidien des équipes.',
    speaker: 'Équipe MIP',
    platform: 'Kmeet',
    duration: '40 min',
    audience: 'Centres dentaires & groupes',
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'adf-2026',
    date: '2026-11-24T09:00:00',
    title: 'Congrès ADF 2026 — Paris',
    desc: 'Retrouvez l’équipe sur notre stand pendant les quatre jours du congrès pour une démonstration de la plateforme.',
    speaker: 'Équipe MIP',
    platform: 'Palais des Congrès, Paris',
    duration: '4 jours',
    audience: 'Tous profils',
    onSite: true,
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'mdr-2026-07-08',
    date: '2026-07-08T18:30:00',
    title: 'Traçabilité implantaire : ce que le règlement MDR change vraiment',
    desc: 'Obligations issues du règlement (UE) 2017/745, articulation avec le Décret n°2015-1171 et conséquences concrètes sur l’organisation du cabinet.',
    speaker: 'Équipe MIP',
    platform: 'Kmeet',
    duration: '45 min',
    audience: 'Chirurgiens-dentistes',
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'rappel-2026-06',
    date: '2026-06-03T18:30:00',
    title: 'Rappel produit : identifier vos patients en moins de 2 minutes',
    desc: 'Démonstration complète du parcours matériovigilance, du signalement du lot défectueux à la liste nominative des patients concernés.',
    speaker: 'Équipe MIP',
    platform: 'Kmeet',
    duration: '40 min',
    audience: 'Chirurgiens-dentistes & centres dentaires',
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'labo-2026-05',
    date: '2026-05-20T18:30:00',
    title: 'Laboratoires de prothèses : intégrer la traçabilité sans double saisie',
    desc: 'Connexion API au logiciel de laboratoire, certificat de conformité et échange de données avec le cabinet prescripteur.',
    speaker: 'Équipe MIP',
    platform: 'Kmeet',
    duration: '35 min',
    audience: 'Laboratoires de prothèses',
    registerUrl: null,
    replayUrl: null,
  },
  {
    id: 'decret-2026-04',
    date: '2026-04-15T18:30:00',
    title: 'Décret 2015-1171 : remettre un passeport implantaire conforme',
    desc: 'Contenu obligatoire du passeport, modalités de remise au patient et preuve de la remise en cas de litige.',
    speaker: 'Dr. Mercier, directrice clinique · Équipe MIP',
    platform: 'Kmeet',
    duration: '50 min',
    audience: 'Chirurgiens-dentistes',
    registerUrl: null,
    replayUrl: null,
  },
]

const events = { fr }

export function getEvents(lang) {
  return events[lang] ?? events.fr
}

/** Splits the list into future sessions and past ones, each chronologically sorted. */
export function splitEvents(list, now = new Date()) {
  const upcoming = []
  const past = []
  for (const e of list) {
    ;(new Date(e.date) >= now ? upcoming : past).push(e)
  }
  upcoming.sort((a, b) => new Date(a.date) - new Date(b.date))
  past.sort((a, b) => new Date(b.date) - new Date(a.date))
  return { upcoming, past }
}

export function formatEventDate(iso, lang = 'fr') {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso))
}

export function formatEventTime(iso, lang = 'fr') {
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : lang, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}
