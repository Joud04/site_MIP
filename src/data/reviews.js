/**
 * Avis Google affichés dans la section « Témoignages » de la landing.
 *
 * Trello [Landing] « Avis — remplacer par nos vrais avis Google » :
 * ⚠️ ACTION MANUELLE — renseigner GOOGLE_REVIEWS avec les VRAIS avis Google
 * (texte, auteur, note). Les anciens témoignages fictifs (Dr. Laurent /
 * Dr. Mercier / Dr. Benali) ont été retirés. AUCUN avis n'est inventé ici :
 * tant que ce tableau est vide, la section affiche un emplacement réservé
 * balisé, pas de faux avis.
 *
 * Forme d'un avis :
 *   {
 *     author: 'Prénom N.',   // nom affiché sur l'avis Google
 *     role: 'Ville',         // optionnel — ex. spécialité / ville
 *     rating: 5,             // note de 1 à 5
 *     quote: 'Texte de l'avis…',
 *     date: '2026-06-01',    // optionnel — ISO 8601
 *   }
 */

/** URL de la fiche Google My Business (pour la mention de source). TODO. */
export const GOOGLE_PLACE_URL = ''

/** @type {Array<{author:string, role?:string, rating:number, quote:string, date?:string}>} */
export const GOOGLE_REVIEWS = [
  // TODO: coller ici les vrais avis Google. Ne rien inventer.
]
