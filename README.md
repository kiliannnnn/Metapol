# Metapol

Un site qui vulgarise et simplifie la politique française à partir de sources officielles (LegiFrance, Assemblée Nationale).

## Architecture

- **Frontend**: Astro + SolidJS + TailwindCSS + daisyUI
- **Base de données**: SQLite (better-sqlite3)
- **IA**: Ollama (local) pour le développement, OpenAI pour la production
- **Source de données**: API Legifrance

## Installation

```bash
npm install
```

## Configuration

Créer un fichier `.env` basé sur `.env.example`:

```bash
# Legifrance API credentials
# Get them from: https://piste.gouv.fr
LEGIFRANCE_API_URL=https://sandbox-api.piste.gouv.fr/dila/legifrance/lf-engine-app
LEGIFRANCE_OAUTH_URL=https://sandbox-oauth.piste.gouv.fr/api/oauth/token

# Oauth
CLIENT_ID=YOUR_CLIENT_ID
CLIENT_SECRET=YOUR_CLIENT_SECRET
# API keys
API_KEY=YOUR_API_KEY
API_KEY_SECRET=YOUR_API_KEY_SECRET


# Ollama
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=gemma3:4b
# OpenAI
OPENAI_API_KEY=YOUR_OPENAI_API_KEY
OPENAI_MODEL=gpt-4
```

## Pipeline de données

Le pipeline extraction des données officielles, les analyse et génère du contenu vulgarisé:

```bash
# Seed de la base avec les topics core
npm run seed

# Étape 1: Fetch les nouveaux textes depuis Legifrance
npm run fetch

# Étape 2: Extrait et nettoie les données
npm run extract

# Étape 3: Catégorise les items vers les topics
npm run categorize

# Étape 4: Génère les résumés vulgarisés via IA
npm run ai

# Étape 5: Publie les événements en base
npm run publish

# Pipeline complet (une commande pour tout lancer)
npm run pipeline
```

## Structure des données

```
data/
├── metapol.db          # Base SQLite
└── intermediate/       # Fichiers JSON intermédiaires (debug)
```

### Tables principales

- **topics**: Sujets politiques (retraite, immigration, économie, etc.)
- **raw_items**: Données brutes fetchées depuis les APIs
- **extracted_items**: Données nettoyées et structurées
- **categorizations**: Liaison items → topics avec score de confiance
- **events**: Événements politiques publiés
- **ai_outputs**: Résumés vulgarisés générés par IA

## Développement

```bash
# Serveur de dev
npm run dev

# Build pour production
npm run build
```

## Sources de données

- **LegiFrance API** (prioritaire): Textes de loi, décrets, codes consolidés
- **Assemblée Nationale RSS** (à implémenter): Flux des débats et votes

## License

MIT
