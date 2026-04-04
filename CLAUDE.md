# CLAUDE.md — App Store Price Explorer

## Projet

Application web Nuxt 3 qui compare les prix d'une application App Store dans ~155 pays. L'utilisateur entre un App ID, le serveur interroge l'API iTunes pour chaque pays et renvoie les résultats avec prix en devise locale, drapeaux, tri et filtre.

## Stack technique

- **Nuxt 3** (Vue 3 + Nitro server engine)
- **TypeScript** côté serveur
- **CSS vanilla** avec variables CSS (pas de Tailwind)
- **Fonts** : Outfit (display) + JetBrains Mono (monospace)
- **Déploiement** : Netlify (preset Nitro `netlify`)

## Structure du projet

```
appstore-prices/
├── app.vue                    # Shell — monte <NuxtPage />
├── pages/
│   └── index.vue              # Page unique — UI complète (search, résultats, stats)
├── server/
│   └── api/
│       └── prices.get.ts      # Route API GET /api/prices?id=XXXXX
├── assets/
│   └── main.css               # Variables CSS globales, keyframes, reset
├── nuxt.config.ts             # Config Nuxt, preset Netlify, Google Fonts
├── netlify.toml               # Config build Netlify
├── package.json
└── .gitignore
```

## Architecture

### Frontend (`pages/index.vue`)
- Single page Vue 3 avec Composition API (`<script setup>`)
- Appel `$fetch('/api/prices', { params: { id } })` vers la route serveur
- Données réactives : `appId`, `loading`, `error`, `data`, `sortBy`, `filterText`
- Computed properties pour tri (prix asc/desc, alphabétique), filtre par nom/code pays, stats (moins cher, plus cher, gratuit)
- Transitions Vue (`<Transition>`, `<TransitionGroup>`) pour les animations

### Backend (`server/api/prices.get.ts`)
- Route GET Nitro : `/api/prices?id={appId}`
- Liste de ~155 pays avec code ISO, nom français, emoji drapeau
- Étape 1 : fetch info app depuis le store US (`itunes.apple.com/lookup?id=X&country=US`)
- Étape 2 : fetch prix par batch de 15 pays en parallèle (`Promise.all`)
- Timeout de 8s par requête, les pays en erreur sont ignorés silencieusement
- Retourne `{ appInfo, results[], total }`

### API externe
- **iTunes Search API** : `https://itunes.apple.com/lookup?id={id}&country={countryCode}`
- Pas de clé API requise
- Les requêtes passent côté serveur → pas de CORS
- Retourne : `trackName`, `price`, `formattedPrice`, `currency`, `artworkUrl100`, etc.

## Commandes

```bash
npm install          # Installer les dépendances
npm run dev          # Dev server sur http://localhost:3000
npm run build        # Build production (Netlify)
npm run preview      # Preview du build
```

## Conventions de code

- Langue de l'UI : **français**
- Langue du code/commentaires : **anglais**
- CSS : variables dans `:root` de `assets/main.css`, styles scoped dans les composants
- Pas de store Pinia — état local dans la page
- Pas de composants séparés — tout est dans `pages/index.vue` (app simple)
- Noms de fichiers API Nitro : `{nom}.get.ts` pour les routes GET

## Design

- Thème dark (fond `#06060b`)
- Palette : accent vert `#22d89e`, rouge `#f06070`, orange `#f0a040`, bleu `#5088ff`
- Grid background subtile + glow orbs en arrière-plan
- Cards avec border subtle, hover lift, highlight vert pour le moins cher / rouge pour le plus cher
- Responsive : grid collapse en 1 colonne sur mobile, search box empilée

## Points d'attention

- La liste des pays est hardcodée dans `server/api/prices.get.ts`. Pour ajouter/supprimer un pays, modifier le tableau `COUNTRIES` en haut du fichier.
- L'API iTunes peut rate-limit si trop de requêtes. Le batch de 15 est un compromis vitesse/fiabilité.
- Les prix retournés sont en devise locale. Il n'y a pas de conversion USD côté serveur (Apple ne fournit pas de taux de change).
- Le champ `formattedPrice` d'Apple inclut déjà le symbole de devise (ex: "1,09 €", "$0.99", "¥160").
- Si l'app n'existe pas dans un pays, le `resultCount` est 0 et le pays est simplement omis des résultats.
