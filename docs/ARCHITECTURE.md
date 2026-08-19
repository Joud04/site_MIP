# Architecture — site vitrine My Implant Passport

> Vue d'ensemble technique du dépôt : technos, arborescence, rôle de chaque
> fichier clé et flux de données. Documente l'état **réel** du code
> (branche `main`, lot 2 du 18/08/2026).

## Sommaire
1. [Stack & versions](#1-stack--versions)
2. [Arborescence commentée](#2-arborescence-commentée)
3. [Rôle des fichiers clés](#3-rôle-des-fichiers-clés)
4. [Flux de données](#4-flux-de-données)
5. [Routage](#5-routage)
6. [Internationalisation (i18n)](#6-internationalisation-i18n)
7. [Région & TVA (HT/TTC)](#7-région--tva-httc)
8. [API back-end](#8-api-back-end)
9. [Tests](#9-tests)

---

## 1. Stack & versions

Versions exactes lues dans `package.json` :

| Domaine | Outil | Version |
| --- | --- | --- |
| Build / dev server | **Vite** | `^8.0.12` |
| Framework UI | **React** + React DOM | `^19.2.6` |
| Plugin React (Vite) | `@vitejs/plugin-react` | `^6.0.1` |
| Routage | **react-router-dom** | `^7.18.0` |
| Animations | **framer-motion** | `^12.40.0` |
| CSS | **Tailwind CSS** | `^3.4.19` (+ `postcss` `^8.5.15`, `autoprefixer` `^10.5.0`) |
| Lint | **ESLint** | `^10.3.0` (config plate `eslint.config.js`) |
| Tests E2E | **@playwright/test** | `^1.62.1` |
| Tests API | **`node --test`** (runner natif Node) | — |
| Type de module | ESM (`"type": "module"`) | — |

Aucune dépendance i18n externe : le système de traduction est **maison**
(contexte React + `localStorage`). Le back-end (`server/`) est **zéro-dépendance**
(module `http` natif de Node).

## 2. Arborescence commentée

```
site_MIP/
├── index.html                 # point d'entrée HTML (monte #root)
├── vite.config.js             # port dev/preview = 8080 (strictPort)
├── tailwind.config.js         # thème DA v2 (couleurs sage/graphite, tokens da-*)
├── postcss.config.js          # tailwindcss + autoprefixer
├── eslint.config.js           # config ESLint plate (react-hooks, react-refresh)
├── playwright.config.js       # E2E : lance API:8787 + Vite:5199, locale fr-FR
│
├── src/
│   ├── main.jsx               # bootstrap React : BrowserRouter > LanguageProvider > RegionProvider > App
│   ├── App.jsx                # table des routes + chrome commun (SiteNav / SiteFooter)
│   ├── index.css              # directives Tailwind + classes utilitaires da-* (boutons, conteneurs)
│   │
│   ├── pages/                 # une page par route
│   │   ├── Landing.jsx        # « / » — assemble les sections showcase
│   │   ├── Fonctionnalites.jsx# « /fonctionnalites » — piloté par data/features.js
│   │   ├── Offres.jsx / Offre.jsx  # « /offres », « /offres/:slug » — fiches produit par cible
│   │   ├── Souscrire.jsx      # « /souscrire » — formulaire d'achat
│   │   ├── Contact.jsx        # « /contact » — formulaire de contact
│   │   ├── Faq.jsx            # « /faq » — accordéon + recherche
│   │   ├── Evenements.jsx     # « /evenements » — webinaires + replays
│   │   ├── Legal.jsx          # « /cgv », « /mentions-legales », « /confidentialite »
│   │   └── Home.jsx           # (legacy, non routé — voir §3)
│   │
│   ├── components/
│   │   ├── showcase/          # briques de la landing + chrome du site
│   │   │   ├── Hero, LogosBar, ProblemSection, ForWho, FeatureGrid,
│   │   │   │   HowItWorks, LegalBand, Pricing, Testimonials, CtaSection
│   │   │   ├── SiteNav.jsx / SiteFooter.jsx     # en-tête / pied global
│   │   │   ├── BrandMark.jsx  # logo + wordmark (⏳ asset logo à déposer)
│   │   │   ├── VatToggle.jsx  # bascule HT/TTC
│   │   │   ├── FeatureVisuals.jsx  # maquettes SVG des blocs fonctionnalités
│   │   │   └── PageHeader, Accordion, Field, Consent, Rich, …
│   │   └── Reveal.jsx         # révélation au scroll (framer-motion + IntersectionObserver)
│   │
│   ├── data/                  # CONTENU éditorial (source de vérité hors i18n plate)
│   │   ├── features.js        # page Fonctionnalités : 5 blocs numérotés + bloc final
│   │   ├── offers.js          # fiches produit (praticien / laboratoire / centre)
│   │   ├── pricing.js         # 5 plans, TVA, mapping plan → cible
│   │   ├── reviews.js         # avis Google (⚠️ à remplir — voir §4)
│   │   ├── faq.js             # rubriques + questions FAQ
│   │   ├── events.js          # webinaires / replays
│   │   └── legal.js           # CGV / mentions / confidentialité
│   │
│   ├── i18n/
│   │   ├── showcase.js        # dictionnaire FR/EN/ES à clés plates (landing, nav, tarifs…)
│   │   ├── content.js         # dictionnaire imbriqué legacy (fr/en) — pages Souscrire
│   │   ├── site.js            # libellés divers (offres, souscrire…)
│   │   └── LanguageContext.jsx# provider + hook useLang() → tx('clé')
│   │
│   ├── context/
│   │   └── RegionContext.jsx  # région détectée + mode HT/TTC → hook useRegion()
│   │
│   └── lib/
│       ├── api.js            # client HTTP des formulaires (VITE_API_URL)
│       └── geo.js            # détection région/langue via fuseau horaire (sans geo-IP)
│
├── server/                    # API publique des formulaires (Node http natif)
│   ├── index.js               # entrée : lit PORT / CORS_ORIGIN, démarre le serveur
│   ├── app.js                 # routes : /api/health, /api/contact, /api/subscribe
│   ├── lib/validation.js      # validation des payloads contact / subscribe
│   ├── lib/notify.js          # notification (STUB : log seulement, aucun secret)
│   └── test/                  # tests node:test (validation + api)
│
├── e2e/                       # specs Playwright
├── docs/                      # cette documentation
└── public/                    # assets statiques servis tels quels (logo à déposer ici)
```

> Artefacts HTML à la racine (`mip_da_v2.html`, `mip_multilang.html`,
> `mip_features.html`, `mip_faq.html`) = **sources de conception** dont le site a
> été extrait. Ils ne sont pas servis ; ils servent de référence DA/copie.

## 3. Rôle des fichiers clés

- **`src/App.jsx`** — déclare toutes les routes (`<Routes>`), les alias/redirections
  (`/tarifs` → `/#tarifs`), et enveloppe chaque page d'une transition `framer-motion`.
  `SiteNav` et `SiteFooter` sont rendus autour du `<Routes>` (présents sur toutes les pages).
- **`src/pages/Landing.jsx`** — n'a aucune logique : il empile dans l'ordre les
  sections `showcase/` (Hero → LogosBar → ProblemSection → ForWho → FeatureGrid →
  HowItWorks → LegalBand → Pricing → Testimonials → CtaSection).
- **`src/pages/Fonctionnalites.jsx`** — page **data-driven** : lit `getFeatures(lang)`
  et rend chaque bloc. Aucun texte en dur ; tout vient de `data/features.js`.
- **`src/data/features.js`** — contenu de la page Fonctionnalités. Objet `fr`
  uniquement ; `getFeatures(lang)` retombe sur `fr` pour toute autre langue.
  Un bloc = `{ id, visual, num, title, desc, badge?, points[], callout?, noSubscribe? }`.
  `num: null` retire la numérotation d'un bloc ; `visual: null` retire la maquette.
- **`src/data/offers.js`** — fiches produit `/offres/:slug` (praticien / laboratoire /
  centre-dentaire) : `lead`, `needs[]` (« Vos enjeux »), `included[]` (« Ce qui est
  inclus », puces ✓), `compliance[]` (chips), `note`.
- **`src/data/pricing.js`** — **source de vérité des prix** : `PLANS` (n° / clé /
  `price` / `best` / `off`), `PRICE_BASIS = 'ttc'`, `VAT_RATE = 0.2`, et les helpers
  `priceOf` / `formatPrice` / `targetOfPlan`. Le libellé des plans vit dans `showcase.js`.
- **`src/i18n/showcase.js`** — dictionnaire principal **à clés plates**
  (`'pricing.p1.name'`, `'fw.ch.l5'`…), une entrée par langue `fr` / `en` / `es`.
- **`src/i18n/LanguageContext.jsx`** — expose `tx('clé')` (lookup plat avec repli FR),
  `lang`, `setLang`, `toggle`, et `t` (dictionnaire imbriqué legacy pour Souscrire).
- **`src/components/Reveal.jsx`** — anime l'opacité 0→1 au scroll. ⚠️ Effet de bord
  connu : une capture d'écran pleine page fige les blocs hors-viewport en **blanc**
  (artefact visuel, pas un bug) ; Playwright `toBeVisible()` scrolle et confirme le rendu.
- **`src/pages/Home.jsx`** — page **legacy non routée** (aucune `<Route>` ne la référence).
  Conservée pour historique ; la page d'accueil réelle est `Landing.jsx`. *(À confirmer :
  candidate à suppression.)*

## 4. Flux de données

**Où vivent les textes** (par ordre de priorité selon la page) :

| Surface | Source du texte | Multilingue ? |
| --- | --- | --- |
| Landing, nav, footer, tarifs (libellés), CTA | `src/i18n/showcase.js` (`tx('clé')`) | **FR / EN / ES** |
| Page Fonctionnalités | `src/data/features.js` | FR seul (repli `fr`) |
| Fiches produit `/offres/*` | `src/data/offers.js` | FR seul (repli `fr`) |
| Prix (montants, TVA) | `src/data/pricing.js` | agnostique (formatage par langue) |
| Avis / témoignages | `src/data/reviews.js` | agnostique (contenu unique) |
| FAQ, événements, légal | `data/faq.js`, `data/events.js`, `data/legal.js` | selon fichier |
| Pages Souscrire (legacy) | `src/i18n/content.js` (`t`) | FR / EN |

**Comment une page est assemblée** (exemple landing) :

```
main.jsx
  └─ LanguageProvider (fournit tx())   ─┐
       └─ RegionProvider (fournit HT/TTC)│
            └─ App (Routes)              │
                 └─ Landing              │
                      └─ Pricing ────────┘ appelle tx('pricing.p1.name')
                            └─ PLANS (data/pricing.js) → formatPrice(plan, vatMode, lang)
```

Chaque composant showcase appelle `useLang()` pour `tx('clé')` et, pour les prix,
`useRegion()` pour connaître le mode HT/TTC courant. Les données chiffrées viennent
toujours de `data/`, jamais du dictionnaire i18n.

**Avis Google (`data/reviews.js`)** — `GOOGLE_REVIEWS` est un tableau **vide** en
l'état (les anciens témoignages fictifs ont été retirés). Tant qu'il est vide,
`Testimonials.jsx` affiche un emplacement réservé balisé ; dès qu'on y colle de vrais
avis (`{ author, role?, rating, quote, date? }`), la grille de cartes s'affiche.
Aucun avis n'est inventé dans le code.

## 5. Routage

Déclaré dans `src/App.jsx` :

| Route | Page | Note |
| --- | --- | --- |
| `/` | `Landing` | page d'accueil |
| `/fonctionnalites` | `Fonctionnalites` | data-driven |
| `/faq` | `Faq` | |
| `/souscrire` | `Souscrire` | `?plan=N` pré-sélectionne un plan |
| `/evenements` | `Evenements` | |
| `/contact` | `Contact` | |
| `/offres`, `/offres/:slug` | `Offres`, `Offre` | slugs : `praticien`, `laboratoire`, `centre-dentaire` |
| `/cgv`, `/mentions-legales`, `/confidentialite` | `Legal` | même page, prop `id` |
| `/tarifs` → `/#tarifs` | `Navigate` | **la grille tarifaire vit sur la landing** (ancre `#tarifs`) |
| `/nous-contacter` → `/contact`, `/evenement` → `/evenements`, `/equipe` → `/` | `Navigate` | alias legacy |
| `*` | `NotFound` | 404 |

## 6. Internationalisation (i18n)

- Dictionnaire **plat** dans `showcase.js` : `{ fr: {...}, en: {...}, es: {...} }`.
- Accès via `tx('clé')` — repli automatique sur `DEFAULT_LANG` (`fr`) si la clé manque.
- Langue initiale : un visiteur connu garde son choix (`localStorage['mip-lang']`) ;
  un nouveau visiteur est servi selon sa région (voir `lib/geo.js` → `detectLanguage`).
- Les pages **data-driven** (Fonctionnalités, Offres) sont FR seul : leurs getters
  (`getFeatures`, `getOffer`) retombent sur `fr` pour toute autre langue.

## 7. Région & TVA (HT/TTC)

- `src/lib/geo.js` détecte la région à partir du **fuseau horaire IANA** du navigateur
  (repli `navigator.language`) — **aucun appel geo-IP**, donc aucune donnée personnelle
  ne quitte le navigateur (pas d'enjeu RGPD/consentement).
- Règles : France → `ttc` ; Europe / hors-Europe → `ht`.
- `RegionContext` expose `vatMode`, `setVatMode` (bascule via `VatToggle`) et `vatKey`.
  Le choix est mémorisé dans `localStorage['mip-vat-mode']`.
- `PRICE_BASIS = 'ttc'` dans `pricing.js` : les montants stockés sont des **TTC** ;
  le HT est dérivé (`price / 1.2`). ⚠️ **Assomption à confirmer** signalée en tête de
  `pricing.js` — si les prix de référence sont en réalité HT, il suffit de passer
  `PRICE_BASIS` à `'ht'`.

## 8. API back-end

`server/` — serveur HTTP natif (aucune dépendance) :

| Endpoint | Rôle |
| --- | --- |
| `GET /api/health` | sonde de disponibilité |
| `POST /api/contact` | formulaire contact / demande de démo |
| `POST /api/subscribe` | formulaire d'achat / souscription |

- Validation dans `lib/validation.js` (rejette les payloads invalides en `400`).
- `lib/notify.js` est un **stub** : il journalise la soumission et renvoie un accusé
  (`transport: 'stub'`). **Aucun email réel n'est envoyé, aucun secret requis.** Pour
  activer l'envoi, remplacer le `transport` par un client SMTP/API implémentant `send(record)`.
- Côté front, `src/lib/api.js` ne poste que si `VITE_API_URL` est défini
  (`apiEnabled()`). Sans cette variable (build statique par défaut), les formulaires
  gardent leur confirmation locale.

## 9. Tests

- **E2E Playwright** (`e2e/`) : `playwright.config.js` démarre automatiquement l'API
  (`:8787`) et un serveur Vite (`:5199`, avec `VITE_API_URL` pointant sur l'API), locale
  `fr-FR`, fuseau `Europe/Paris` (détection région déterministe). Projet unique : chromium.
- **API** (`server/test/`) : `node --test` (voir `npm run test:api`).
- Détail des commandes : voir [CONTRIBUTING.md](./CONTRIBUTING.md).
