# 🌍 App Store Price Explorer

Compare les prix des applications App Store dans tous les pays du monde.

## Stack

- **Nuxt 3** — Framework Vue.js avec rendu serveur
- **Nitro** — Moteur serveur (route API `/api/prices`)
- **Netlify** — Déploiement serverless

## Déploiement sur Netlify

### Option 1 : Via GitHub (recommandé)

1. Pousse ce dossier sur un repo GitHub
2. Va sur [app.netlify.com](https://app.netlify.com)
3. Clique "Add new site" → "Import an existing project"
4. Connecte ton repo GitHub
5. Les paramètrstoes de build sont déjà configurés dans `netlify.toml`
6. Clique "Deploy site"

### Option 2 : Via Netlify CLI

```bash
# Installe Netlify CLI
npm i -g netlify-cli

# Dans le dossier du projet
npm install
npm run build

# Déploie
netlify deploy --prod --dir=dist
```

## Développement local

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000

## Comment ça marche

- L'utilisateur entre un App ID (ex: `389801252`)
- La route API `/api/prices` interroge l'API iTunes pour ~155 pays **côté serveur**
- Pas de problème CORS puisque les requêtes partent du serveur Netlify
- Les résultats sont affichés avec tri, filtre et stats
