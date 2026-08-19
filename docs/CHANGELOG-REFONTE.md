# Changelog refonte — site vitrine MIP

> Récapitulatif des lots de refonte issus du tableau Trello « Produit MIP ».
> Cartes traitées, fichiers touchés, décisions prises.

## Sommaire
- [Lot 1 — 11/08/2026 (mergé)](#lot-1--11082026-mergé)
- [Lot 2 — 18/08/2026](#lot-2--18082026)
- [En attente côté produit](#en-attente-côté-produit)

---

## Lot 1 — 11/08/2026 (mergé)

Refonte Landing + Page Fonctionnalités. **13 cartes** implémentées et testées, plus
décisions de suivi (dénumérotation du bloc final, harmonisation du badge « Chronophage »,
enrichissement de la puce PDF F01).

**Commits (branche `main`)** :

| Hash | Message |
| --- | --- |
| `dc35703` | `feat(landing): refonte sections Problème, ForWho, LogosBar, FeatureGrid` |
| `ca75946` | `feat(fonctionnalites): réordonnancement, épuration blocs, bloc final dénuméroté` |
| `3c13b59` | `test(e2e): couverture refonte Landing + Page Fonctionnalités` |

**Principaux changements**
- Landing : constat « Problème » reformulé (dizaines d'heures + 90 %), LogosBar (Oralys
  ajouté ; Veasy / Julie Solutions retirés), ForWho (puces chirurgiens/labos), FeatureGrid
  (Gestion du stock remplace Rapports ; 2 nouvelles tuiles ; API sans noms de logiciels).
- Page Fonctionnalités : bannière épurée (chips retirées), réordonnancement `01 → 05`,
  **bloc final Rapports dénuméroté** (`num: null`), retraits ex-F03/ex-F06, boutons
  « Souscrire » retirés de certains blocs, puce PDF F01 enrichie (« traçabilité papier »).
- i18n FR/EN/ES du badge « Chronophage » (`prob.c2.stat` → « Des dizaines d'heures perdues »).

**Fichiers touchés** : `src/components/showcase/*` (Landing), `src/data/features.js`,
`src/pages/Fonctionnalites.jsx`, `src/i18n/showcase.js`, `e2e/refonte-landing-fonctionnalites.spec.js`.

**Assets restés en attente** (cartes en « A faire ») : logo MIP (header) et capture PNG
de la fiche patient (bloc F01) — voir [en attente](#en-attente-côté-produit).

---

## Lot 2 — 18/08/2026

Cartes `[Tarifs]`, `[Landing]`, `[Produit]`. **3 cartes implémentées** (→ A valider),
**1 structure livrée + action manuelle**, **4 cartes tenues** (ambiguës / en attente de
validation).

### Implémenté → « A valider »

| Carte | Changement | Fichiers |
| --- | --- | --- |
| **[Landing] Chirurgiens-dentistes** | Retrait de la puce ✓ « Conformité Décret 2015-1171 » (7 → 6 puces), FR/EN/ES + décrément `lines` | `src/i18n/showcase.js`, `src/components/showcase/ForWho.jsx` |
| **[Landing] Bas de page** | Retrait « sans carte bancaire » (FR/EN/ES) + retrait mentions Décret / MDR / adresse du pied de landing (bloc `#cta`) ; « Hébergé en France » conservé | `src/i18n/showcase.js`, `src/components/showcase/CtaSection.jsx` |
| **[Produit] Vos enjeux** | Fiche `/offres/praticien` : nouveau 1ᵉʳ enjeu (« …sans que vous ou votre équipe y passiez du temps. ») + dernière puce ✓ (« Partage sécurisé d'un dossier ou d'un acte… laboratoire de prothèse. ») | `src/data/offers.js` |

### Structure livrée + action manuelle

| Carte | Livré | Reste à faire |
| --- | --- | --- |
| **[Landing] Avis Google** | Nouveau fichier éditable `src/data/reviews.js` (`GOOGLE_REVIEWS`, `GOOGLE_PLACE_URL`) ; `Testimonials.jsx` recâblé (rendu piloté par les données, emplacement réservé balisé si vide) ; **anciens témoignages fictifs retirés** | ⚠️ Fournir les vrais avis Google (texte, auteur, note) — **aucun avis inventé** |

### Tenu en « A faire » (renommé avec statut)

| Carte | Raison |
| --- | --- |
| **[Tarifs] CTA « Commencez, résiliez… »** | ⏳ Aucun CTA mal routé trouvé dans le repo : nav/footer/`Pricing` pointent déjà vers `/#tarifs`. La phrase n'existe que comme **texte non cliquable** (`pricing.intro`) dans la section Tarifs. Concerne probablement le site en ligne → emplacement exact à préciser. |
| **[Tarifs] Afficher TTC + HT** | ⏳ Non implémenté volontairement : la grille exacte doit être validée (voir questions). |
| **[Tarifs] Plan mis en avant = 66 €** | ⏳ Dépend de la grille TTC+HT non confirmée (aucun plan à 66 € aujourd'hui : 65 / 90 / 65 / 130 / 200). |
| **[Produit] Fiche patient** | ⏳ Aucune section « Fiche patient » (au sens présentation produit) dans le repo vitrine ; le texte cible évoque la fiche praticien `/offres` mais la formulation ne correspond pas exactement → app SaaS ou fiche `/offres/praticien` ? à clarifier. |

### Nouveaux tests

`e2e/refonte-tarifs-produit-lot2.spec.js` (4 tests) : puce décret retirée, bas de landing
épuré (carte bancaire + décret/MDR/adresse), avis fictifs retirés + emplacement Google,
« Vos enjeux » praticien.

### Résultat des tests (lot 2)

`eslint` propre · `vite build` OK · **Playwright 32/32** · **API 15/15** ·
**0 erreur console** (desktop + mobile sur `/`, `/fonctionnalites`, `/offres/praticien`).

---

## En attente côté produit

- **Assets** : logo MIP (`public/logo.svg` — branché ensuite dans `BrandMark.jsx`) ;
  capture PNG fiche patient (bloc F01, `data/features.js`) ; avis Google réels
  (`data/reviews.js`).
- **Validations** : grille tarifaire TTC+HT (montants exacts par plan) — bloque
  « Afficher TTC + HT » et « Plan mis en avant = 66 € ».
- **Clarifications** : emplacement réel du CTA « Commencez, résiliez… » ; nature de la
  section « Fiche patient » (vitrine vs app SaaS).
