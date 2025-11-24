# 🗺️ Places Rating - Quick Start Guide

## ⚡ Démarrage rapide

### Option 1: Script automatique (Recommandé)

**Sur Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

**Sur Windows:**
```bash
start.bat
```

### Option 2: Démarrage manuel

**Terminal 1 - Backend (MongoDB requis)**:
```bash
cd server
npm start
```

**Terminal 2 - Frontend**:
```bash
npm start
```

Accédez à l'application: `http://localhost:3000`

## 🎯 Premiers pas

1. **Créer un compte** - Cliquez sur "Register here"
2. **Ajouter un établissement** - Cliquez sur la carte pour ajouter un lieu
3. **Ajouter un avis** - Ouvrez un établissement et cliquez "Add Review"
4. **Rechercher des amis** - Utilisez la barre de recherche en haut

## 📋 Prérequis

- **Node.js** 16 ou plus
- **MongoDB** local ou distant
- **Ports libres**: 3000 (frontend), 5000 (backend)

## 🔧 Configuration

### Variables d'environnement du backend (`server/.env`)
```
MONGODB_URI=mongodb://localhost:27017/establishments-app
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

### Variables d'environnement du frontend (`.env`)
```
VITE_API_URL=http://localhost:5000/api
```

## 📚 Structure du code

```
src/
├── components/        # Composants réutilisables
├── pages/            # Pages principales
├── context/          # Context React
├── utils/            # Utilitaires (API, hooks)
└── App.jsx           # Composant racine

server/
├── models/           # Schémas MongoDB
├── routes/           # Routes API
├── middleware/       # Middlewares (auth, etc)
└── index.js          # Serveur principal
```

## 🐛 Troubleshooting

| Problème | Solution |
|----------|----------|
| Erreur port 3000 | Arrêter un autre service ou utiliser un autre port |
| Erreur port 5000 | Le backend est peut-être déjà lancé |
| MongoDB refusé | Vérifier que MongoDB est en cours d'exécution ou la MONGODB_URI |
| CORS error | Vérifier VITE_API_URL dans .env |
| Pas de données | Créer un compte et ajouter des établissements |

## 📖 Documentation complète

Voir `SETUP_GUIDE.md` pour la documentation complète.

---

**Besoin d'aide? Consultez les logs du serveur pour plus de détails.**
