# My Implant Passport — site vitrine

## Lien du site
https://mip-website.onrender.com

## En bref

Site **vitrine** de My Implant Passport (traçabilité implantaire pour chirurgiens-dentistes
et laboratoires de prothèses). SPA **React 19 + Vite 8 + Tailwind CSS v3**, routée par
`react-router-dom`, animée par `framer-motion`. Internationalisation **maison FR / EN / ES**
(contexte React + `localStorage`, sans dépendance). La landing (`/`) est assemblée à partir
de composants `showcase/` ; la page Fonctionnalités et les fiches produit sont **pilotées par
les données** (`src/data/`). Les prix (`src/data/pricing.js`) s'affichent en **HT ou TTC**
selon la région détectée côté navigateur (fuseau horaire, sans geo-IP). Un petit **back-end
Node** zéro-dépendance (`server/`) valide et acquitte les formulaires contact / souscription
(notification en *stub*, aucun secret requis). Tests : **Playwright** (E2E) + **`node --test`**
(API). Le front se déploie en statique (`dist/`), l'API comme service séparé.

## Documentation

| Document | Contenu |
| --- | --- |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Technos & versions, arborescence commentée, rôle des fichiers clés, flux de données, i18n, région/TVA, API |
| [docs/CONTRIBUTING.md](./docs/CONTRIBUTING.md) | Installer/lancer, tester, modifier un texte, ajouter/réordonner une fonctionnalité, ajouter une langue, conventions de commit, workflow Trello |
| [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) | Build front + API, variables d'environnement, procédure de mise en prod, points à confirmer |
| [docs/CHANGELOG-REFONTE.md](./docs/CHANGELOG-REFONTE.md) | Lots de refonte (11/08 mergé, 18/08) : cartes traitées, fichiers touchés, décisions |

---

Construit à partir des artefacts HTML officiels placés à la racine du dépôt :

| Artefact | Rôle |
| --- | --- |
| `mip_da_v2.html` | Direction artistique v2 (variables CSS, palette, typo, boutons) + structure landing |
| `mip_multilang.html` | Dictionnaires i18n FR / EN / ES + sélecteur de langue |
| `mip_features.html` | Page Fonctionnalités (6 blocs + maquettes produit) |
| `mip_faq.html` | FAQ (6 rubriques, 28 questions, accordéon + recherche) |

## Stack
- **Vite 8** + **React 19** (JSX)
- **Tailwind CSS v3** — `tailwind.config.js`, `postcss.config.js`, directives dans `src/index.css`
- **react-router-dom** — voir la table des routes ci-dessous
- **framer-motion** — transitions de page, révélations au scroll, accordéon
- i18n maison **FR / EN / ES** (contexte React + `localStorage`, sans dépendance)

## Scripts
```bash
npm install      # dépendances
npm run dev      # serveur local → http://localhost:8080
npm run build    # build de production → dist/
npm run preview  # prévisualisation du build → http://localhost:8080
npm run lint     # eslint
```

## Routes

| Route | Page | Ticket Trello |
| --- | --- | --- |
| `/` | Landing (hero, pour qui, fonctionnalités, tarifs, témoignages, CTA) | — |
| `/fonctionnalites` | Détail des fonctionnalités (5 blocs numérotés + bloc final Rapports) | — |
| `/faq` | FAQ (28 questions, recherche + accordéon) | — |
| `/offres` · `/offres/:cible` | Fiches produit praticien / laboratoire / centre dentaire | `VMyYd5Rz` |
| `/souscrire` | Formulaire d'achat (profil, formule, n° Ordre ou SIRET, Stripe/PayPal) | `R91Dk6yc`, `Hshtp7o6`, `XKwav4T8` |
| `/evenements` | Webinaires à venir + archive des replays | `N6pqKxqO`, `wj2euMsi` |
| `/contact` | Formulaire de contact (champ cabinet, compteur de caractères) | `auvUJSpy` |
| `/cgv` | Conditions générales de vente | `dDTMyJRS` |
| `/mentions-legales` · `/confidentialite` | Pages légales | — |
| `/equipe` | Conservée pour les liens entrants, **plus référencée au menu** | `JrYxyeH1` |

Alias de redirection : `/tarifs` → `/#tarifs`, `/nous-contacter` → `/contact`,
`/evenement` → `/evenements`.

## Structure
```
src/
  components/
    showcase/     SiteNav, SiteFooter, BrandMark, LanguageSwitcher, Hero,
                  LogosBar, ProblemSection, ForWho, FeatureGrid, HowItWorks,
                  LegalBand, Pricing, Testimonials, CtaSection, Accordion,
                  PageHeader, FeatureVisuals, Rich, Blocks, Field, Consent,
                  VatToggle
    …             Reveal, ScrollToTop, PageHero, Button, Icons (partagés)
  context/        RegionContext.jsx  (région détectée + mode HT/TTC)
  lib/            geo.js             (détection de région, sans appel réseau)
  pages/          Landing, Fonctionnalites, Faq, Offres, Offre, Souscrire,
                  Evenements, Contact, Legal   (Equipe supprimée ; /equipe → /)
  data/           features.js, faq.js, pricing.js, offers.js, events.js,
                  legal.js, reviews.js  (avis Google — à renseigner)
  i18n/           showcase.js (dictionnaire artefact FR/EN/ES),
                  site.js (clés ajoutées pour les tickets [Site]),
                  content.js (legacy), LanguageContext.jsx
```

## Tarifs HT / TTC et géolocalisation

`src/lib/geo.js` déduit la région du fuseau horaire du navigateur — **aucun appel
à un service de géo-IP**, donc aucune donnée personnelle ne sort du navigateur et
aucun consentement cookie n'est requis.

- France → tarifs **TTC**, interface en français ;
- Union européenne et hors Europe → tarifs **HT**, interface en anglais
  (espagnol si le navigateur est hispanophone).

La détection ne fixe que la valeur initiale : le visiteur peut basculer HT/TTC et
changer de langue, et ces deux choix sont mémorisés dans `localStorage`.

> ⚠️ **Hypothèse à confirmer** — dans `src/data/pricing.js`, les prix hérités de
> `mip_da_v2.html` (65 / 90 / 65 / 130 / 200 €) sont considérés comme des prix
> **TTC**, le HT étant recalculé à 20 %. Si la référence est en réalité le HT,
> il suffit de passer `PRICE_BASIS` à `'ht'` dans ce même fichier.

## Design system (DA v2)
Les tokens de `mip_da_v2.html` existent à deux niveaux :
- **Variables CSS** dans `src/index.css` (`--sage`, `--stone`, `--radius`, …) — lisibles telles quelles ;
- **Tokens Tailwind** dans `tailwind.config.js` — `sage`, `graphite`, `steel`, `warm`, `offw`,
  `line`, `rounded-da`, `shadow-da-*`, `max-w-da`, `font-ui`.

`stone` et `slate` ont été renommés `graphite` et `steel` pour ne pas écraser les
palettes natives de Tailwind.
