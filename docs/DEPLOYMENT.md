# Déploiement — site vitrine MIP

> Comment le site est buildé et mis en production. **Exactitude avant tout** :
> ce qui n'est pas vérifiable dans le dépôt est explicitement signalé
> « à confirmer » et listé en fin de document.

## Sommaire
1. [Vue d'ensemble](#1-vue-densemble)
2. [Build du front](#2-build-du-front)
3. [Déploiement de l'API](#3-déploiement-de-lapi)
4. [Variables d'environnement](#4-variables-denvironnement)
5. [Procédure de mise en production](#5-procédure-de-mise-en-production)
6. [Ce qui n'est PAS dans le repo — à confirmer](#6-ce-qui-nest-pas-dans-le-repo--à-confirmer)

---

## 1. Vue d'ensemble

Le projet se déploie en **deux morceaux indépendants** :

| Brique | Nature | Commande | Sortie |
| --- | --- | --- | --- |
| **Front** (`src/`) | SPA statique (Vite/React) | `npm run build` | dossier `dist/` |
| **API** (`server/`) | service Node HTTP | `node server/index.js` | processus long |

Le front fonctionne **seul** en statique : sans `VITE_API_URL`, les formulaires
restent en confirmation locale (voir `src/lib/api.js`). L'API n'est nécessaire que
pour traiter réellement les soumissions contact / souscription.

> **Cible d'hébergement mentionnée dans le code** : les commentaires de
> `server/index.js` citent **Render** (« deploy `server/` as a separate Web Service »).
> C'est la seule indication d'hébergeur présente dans le dépôt. Aucun fichier de
> configuration Render/Netlify/Vercel/Docker/CI n'est versionné → la plateforme exacte
> et le pipeline restent **à confirmer** (voir §6).

## 2. Build du front

```bash
npm install
npm run build     # → dist/  (assets hashés, prêts à servir en statique)
npm run preview   # contrôle local du build → http://localhost:8080
```

- `vite.config.js` fixe les ports dev/preview à **8080** (`strictPort`). Le build lui-même
  ne dépend pas du port.
- `dist/` contient un `index.html` + assets : à servir derrière n'importe quel hébergeur
  statique. **SPA** → prévoir un *fallback* de toutes les routes vers `index.html`
  (sinon un rafraîchissement sur `/fonctionnalites` renvoie 404). *(Le mécanisme de
  fallback dépend de l'hébergeur — à confirmer, voir §6.)*

## 3. Déploiement de l'API

D'après `server/index.js` (commentaires internes) :

- Déployer `server/` comme **service web séparé**, *Start Command* : `node server/index.js`.
- L'hébergeur injecte le port via la variable **`PORT`** (défaut local : `8787`).
- Définir **`CORS_ORIGIN`** = origine du site statique (sinon CORS ouvert à `*`).
- `lib/notify.js` est un **stub** : les soumissions sont validées, journalisées et
  acquittées, mais **aucun email n'est envoyé et aucun secret n'est requis**. Brancher un
  vrai transport SMTP/API le moment venu (aucune clé à configurer aujourd'hui).

## 4. Variables d'environnement

| Variable | Côté | Rôle | Défaut |
| --- | --- | --- | --- |
| `VITE_API_URL` | Front (build) | Origine de l'API. Vide → formulaires en confirmation locale (`apiEnabled()` = false). | *(vide)* |
| `PORT` | API | Port d'écoute du serveur Node. | `8787` |
| `CORS_ORIGIN` | API | Valeur de `Access-Control-Allow-Origin`. | `*` |

> `VITE_API_URL` est lue **au build** (préfixe `VITE_`) : rebuild nécessaire après tout
> changement. Aucune autre variable/secret n'est utilisée dans le code (pas de clé
> Stripe/PayPal/email versionnée — le paiement réel n'est pas branché ici).

## 5. Procédure de mise en production

Procédure **dérivée du code** (à valider avec l'équipe une fois la plateforme confirmée) :

1. `npm ci` puis `npm run lint`, `npm run test:api`, `npm run test:e2e` → tout doit passer.
2. **API** : déployer `server/` (Start Command `node server/index.js`), définir `PORT`
   (injecté) et `CORS_ORIGIN` = origine du front. Vérifier `GET /api/health` → `{status:"ok"}`.
3. **Front** : définir `VITE_API_URL` = URL publique de l'API, puis `npm run build`.
4. Publier `dist/` sur l'hébergeur statique, avec fallback SPA vers `index.html`.
5. Contrôle post-déploiement : parcourir `/`, `/fonctionnalites`, `/offres/praticien`,
   soumettre le formulaire de contact, vérifier l'absence d'erreur console.

## 6. Ce qui n'est PAS dans le repo — à confirmer

Aucune de ces informations n'est présente dans le dépôt ; **ne pas supposer** — à me
confirmer :

- [ ] **Plateforme d'hébergement réelle** du front et de l'API (Render est *mentionné*
      dans un commentaire, mais aucun `render.yaml` / config n'est versionné).
- [ ] **Pipeline CI/CD** : il n'y a **pas** de dossier `.github/` ni d'autre config CI.
      Le déploiement est-il manuel ? déclenché par push ? Sur quelle branche ?
- [ ] **Domaine(s)** de production et configuration DNS/HTTPS.
- [ ] **Fallback SPA** côté hébergeur statique (règle de réécriture des routes).
- [ ] **Transport email** cible pour `lib/notify.js` (fournisseur, adresse destinataire
      réelle, secrets associés).
- [ ] **Version de Node** de production (pas de `.nvmrc` / champ `engines` dans `package.json`).
- [ ] **Paiement** (Stripe / PayPal) : le formulaire d'achat existe mais aucune
      intégration de paiement réelle n'est câblée côté serveur — à préciser.
