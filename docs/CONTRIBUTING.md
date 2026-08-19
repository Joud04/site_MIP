# Guide de contribution — site vitrine MIP

> Comment installer, lancer, tester et modifier le site au quotidien.

## Sommaire
1. [Prérequis & installation](#1-prérequis--installation)
2. [Lancer le projet en local](#2-lancer-le-projet-en-local)
3. [Lancer les tests](#3-lancer-les-tests)
4. [Modifier un texte](#4-modifier-un-texte)
5. [Ajouter / réordonner une fonctionnalité](#5-ajouter--réordonner-une-fonctionnalité)
6. [Modifier les tarifs](#6-modifier-les-tarifs)
7. [Ajouter / remplacer les avis Google](#7-ajouter--remplacer-les-avis-google)
8. [Ajouter une langue](#8-ajouter-une-langue)
9. [Conventions de commit](#9-conventions-de-commit)
10. [Workflow Trello](#10-workflow-trello)

---

## 1. Prérequis & installation

- **Node.js** ≥ 20 recommandé (runner `node --test` et Vite 8). *(Version exacte non
  épinglée dans le repo — pas de `.nvmrc` ; à confirmer avec l'équipe.)*
- Installer les dépendances :

```bash
npm install
```

## 2. Lancer le projet en local

```bash
npm run dev        # front → http://localhost:8080 (port fixé, strictPort)
npm run build      # build de production → dist/
npm run preview    # sert le build → http://localhost:8080
npm run lint       # ESLint
```

Pour tester les **formulaires** de bout en bout (contact / souscription), lancer aussi
l'API et pointer le front dessus :

```bash
npm run start:api                       # API → http://localhost:8787
# puis, dans un autre terminal :
VITE_API_URL=http://localhost:8787 npm run dev
```

Sans `VITE_API_URL`, les formulaires restent en confirmation locale (aucun POST).

## 3. Lancer les tests

```bash
npm run test:api    # tests API (node --test) : validation + endpoints
npm run test:e2e    # tests E2E Playwright (démarre API:8787 + Vite:5199 tout seuls)
```

- La première exécution Playwright peut nécessiter `npx playwright install chromium`.
- Les specs vivent dans `e2e/`. Un spec par thème (ex. `refonte-tarifs-produit-lot2.spec.js`).
- **Contrôle des erreurs console** : `shots.mjs` visite `/`, `/fonctionnalites` et
  `/offres/praticien` en desktop + mobile et échoue s'il détecte une erreur console.
  L'exécuter contre un serveur déjà lancé :

```bash
npm run preview &                       # ou: npm run dev
BASE=http://localhost:8080 node shots.mjs
```

## 4. Modifier un texte

Repérer d'abord **où vit le texte** (voir [ARCHITECTURE §4](./ARCHITECTURE.md#4-flux-de-données)) :

| Ce que vous voulez changer | Fichier | Langues |
| --- | --- | --- |
| Landing (hero, pour qui, tarifs libellés, CTA…), nav, footer | `src/i18n/showcase.js` | **modifier FR + EN + ES** |
| Page Fonctionnalités | `src/data/features.js` | FR seul |
| Fiches produit `/offres/*` | `src/data/offers.js` | FR seul |
| Montants / TVA | `src/data/pricing.js` | — |
| FAQ / événements / mentions légales | `src/data/faq.js` · `events.js` · `legal.js` | selon fichier |

**Exemple — dictionnaire plat multilingue** (`showcase.js`). Chaque langue est un objet
à clés plates ; il faut éditer la **même clé** dans les trois blocs `fr` / `en` / `es` :

```js
// src/i18n/showcase.js
fr: { /* … */ 'cta.reassure': 'Sans engagement · RGPD', /* … */ },
en: { /* … */ 'cta.reassure': 'No commitment · GDPR compliant', /* … */ },
es: { /* … */ 'cta.reassure': 'Sin compromiso · RGPD', /* … */ },
```

Le composant lit la clé via `tx()` :

```jsx
const { tx } = useLang()
<p>{tx('cta.reassure')}</p>
```

## 5. Ajouter / réordonner une fonctionnalité

Tout se passe dans `src/data/features.js` (tableau `fr.blocks`). L'ordre du tableau =
l'ordre d'affichage ; la numérotation affichée vient du champ `num`.

```js
{
  id: 'scan',                 // ancre + clé du sommaire (doit exister dans fr.jump)
  visual: 'scan',             // nom de maquette (FeatureVisuals.jsx) ; null = pas de visuel
  num: 'Fonctionnalité 01',   // null = bloc non numéroté (ex. bloc final Rapports)
  title: 'Traçabilité au scan,\nen quelques secondes',
  desc: '…',
  badge: { tone: 'legal', text: '⚖️ …' },   // optionnel
  points: ['Puce 1', 'Puce 2'],
  callout: { strong: '…', text: '…' },       // optionnel
  noSubscribe: true,          // optionnel : retire le bouton « Souscrire » du bloc
}
```

- **Réordonner** = déplacer l'objet dans le tableau + ajuster les `num`.
- **Retirer la numérotation** d'un bloc = `num: null` (le composant garde le rendu
  conditionnel `{b.num && …}`).
- Ajouter une entrée au sommaire ? Compléter `fr.jump` avec `{ id, label }` correspondant.

## 6. Modifier les tarifs

Source unique : `src/data/pricing.js`.

- Montants & mise en avant : tableau `PLANS` (`price`, `best` = badge « le plus choisi »,
  `off` = puces grisées).
- Base de prix : `PRICE_BASIS` (`'ttc'` actuellement) + `VAT_RATE`.
- Libellés (noms de plans, puces) : `showcase.js` (`'pricing.p*.…'`, FR/EN/ES).

> ⚠️ Toute refonte de **grille tarifaire** (passage TTC+HT, nouveaux montants) doit être
> validée en amont — voir la carte Trello correspondante et
> [CHANGELOG-REFONTE §Lot 2](./CHANGELOG-REFONTE.md).

## 7. Ajouter / remplacer les avis Google

Éditer `src/data/reviews.js` :

```js
export const GOOGLE_PLACE_URL = 'https://…'   // lien fiche Google (mention de source)
export const GOOGLE_REVIEWS = [
  { author: 'Prénom N.', role: 'Ville', rating: 5, quote: 'Texte de l’avis…', date: '2026-06-01' },
]
```

Dès que `GOOGLE_REVIEWS` contient au moins un avis, `Testimonials.jsx` affiche les
cartes ; sinon un emplacement réservé balisé est montré. **Ne jamais inventer d'avis.**

## 8. Ajouter une langue

1. Dans `src/i18n/showcase.js`, ajouter un bloc `xx: { … }` avec **toutes** les clés
   existantes (repli FR si une clé manque).
2. Déclarer la langue dans `LANGUAGES` / `DEFAULT_LANG` (même fichier).
3. Optionnel : localiser les pages data-driven en ajoutant une clé `xx` dans
   `features.js` / `offers.js` (sinon elles restent en FR par repli).
4. Adapter `src/lib/geo.js` (`detectLanguage`) si la nouvelle langue doit être
   auto-détectée.

## 9. Conventions de commit

**Conventional Commits**, en français, atomiques (un thème par commit) :

```
feat(landing): …        # nouvelle section / contenu landing
feat(tarifs): …         # page/section tarifs
feat(produit): …        # fiches produit /offres
feat(fonctionnalites): …
fix(...): …             # correctif
test(e2e): …            # ajout/màj de specs
docs(...): …            # documentation
chore(i18n): …          # textes FR/EN/ES
```

> Ne pas ajouter de trailer `Co-authored-by` ni de mention d'outil IA dans les commits.
> `trello.json` est **sensible** et ne doit jamais être poussé (déjà dans `.gitignore`).

## 10. Workflow Trello

Tableau **« Produit MIP »** (https://trello.com/b/LMdvcVi7/produit-mip). Colonnes :

```
A faire  →  En cours  →  A valider  →  Fait
```

- On prend une carte dans **A faire**, on l'implémente + on ajoute/ajuste ses tests.
- Une fois codée **et testée**, la carte passe en **A valider** (le·la responsable
  produit valide visuellement avant de la passer en **Fait**).
- Carte **ambiguë**, **bloquée par un asset** ou **en attente de décision** → elle reste
  en **A faire**, renommée avec un statut explicite (`⏳ EN ATTENTE …`, `⚠️ ACTION
  MANUELLE …`), et le point est détaillé dans le compte-rendu.
- La liste **Règles** n'est pas une colonne de travail : ne pas y toucher.
