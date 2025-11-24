# 🗺️ Places Rating - Application d'avis d'établissements

Une application web pour noter des établissements (restaurants, bars, activités) entre amis avec une interface interactive basée sur une carte.

## 🎯 Fonctionnalités

- 🗺️ **Carte interactive** - Visualiser les établissements sur une carte OpenStreetMap avec zoom
- 👤 **Système d'authentification** - Inscription, connexion et gestion de profil
- ⭐ **Système d'avis** - Noter les établissements avec commentaires et évaluations catégorisées
- 🔍 **Recherche d'amis** - Trouver et consulter les profils d'autres utilisateurs
- 📊 **Statistiques** - Voir l'historique des avis et des établissements visités

## 🏗️ Architecture

### Frontend (React)
- **Framework**: React 18
- **Carte**: Leaflet + React-Leaflet
- **API Client**: Axios
- **Authentification**: JWT (LocalStorage)

### Backend (Node.js)
- **Framework**: Express.js
- **Base de données**: MongoDB
- **Authentification**: JWT
- **Sécurité**: Bcryptjs pour le hachage des mots de passe

## 📁 Structure du projet

```
/workspaces/codespaces-react/
├── server/                          # Backend Node.js
│   ├── models/                      # Schémas MongoDB
│   │   ├── User.js
│   │   ├── Establishment.js
│   │   └── Review.js
│   ├── routes/                      # Routes API
│   │   ├── auth.js
│   │   ├── establishments.js
│   │   ├── reviews.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js                  # Middleware JWT
│   ├── index.js                     # Point d'entrée du serveur
│   ├── package.json
│   └── .env
│
├── src/                             # Frontend React
│   ├── components/                  # Composants React
│   │   ├── MapView.jsx
│   │   ├── AddEstablishment.jsx
│   │   ├── AddReview.jsx
│   │   ├── EstablishmentDetail.jsx
│   │   ├── UserProfile.jsx
│   │   ├── UserSearch.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── [fichiers CSS]
│   ├── pages/
│   │   └── Home.jsx
│   ├── context/
│   │   └── AuthContext.jsx          # Context d'authentification
│   ├── utils/
│   │   ├── api.js                   # Client API Axios
│   │   └── useAuth.js               # Hook d'authentification
│   ├── App.jsx
│   └── index.jsx
│
├── package.json
├── .env                             # Variables d'environnement (frontend)
└── vite.config.js
```

## 🚀 Démarrage

### Prérequis
- Node.js 16+
- MongoDB (local ou connexion distante)
- npm ou yarn

### Installation

1. **Installer les dépendances frontend**:
```bash
cd /workspaces/codespaces-react
npm install
```

2. **Installer les dépendances backend**:
```bash
cd /workspaces/codespaces-react/server
npm install
```

### Configuration

1. **Créer le fichier `.env` du serveur** (`server/.env`):
```
MONGODB_URI=mongodb://localhost:27017/establishments-app
JWT_SECRET=your_jwt_secret_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

2. **Configuration du frontend** (`.env` existant):
```
VITE_API_URL=http://localhost:5000/api
```

### Lancer l'application

**Terminal 1 - Démarrer le backend**:
```bash
cd /workspaces/codespaces-react/server
npm start
# ou en mode développement
npm run dev
```

**Terminal 2 - Démarrer le frontend**:
```bash
cd /workspaces/codespaces-react
npm start
```

Le frontend sera accessible à `http://localhost:3000`
L'API backend sera disponible à `http://localhost:5000/api`

## 📚 API Endpoints

### Authentification
- `POST /api/auth/register` - Créer un nouveau compte
- `POST /api/auth/login` - Se connecter

### Établissements
- `GET /api/establishments` - Lister tous les établissements
- `GET /api/establishments/:id` - Obtenir les détails d'un établissement
- `POST /api/establishments` - Créer un nouvel établissement (authentifié)
- `PUT /api/establishments/:id` - Modifier un établissement (authentifié)
- `DELETE /api/establishments/:id` - Supprimer un établissement (authentifié)

### Avis
- `POST /api/reviews` - Ajouter un avis (authentifié)
- `GET /api/reviews/establishment/:id` - Obtenir les avis d'un établissement
- `PUT /api/reviews/:id` - Modifier un avis (authentifié)
- `DELETE /api/reviews/:id` - Supprimer un avis (authentifié)

### Utilisateurs
- `GET /api/users/search?q=query` - Rechercher des utilisateurs
- `GET /api/users/:id` - Obtenir le profil d'un utilisateur
- `GET /api/users/me/profile` - Obtenir son propre profil (authentifié)
- `PUT /api/users/:id` - Modifier son profil (authentifié)

## 🎨 Interface utilisateur

### Pages principales
1. **Login/Register** - Écran d'authentification
2. **Home** - Page principale avec la carte et les fonctionnalités

### Modalités
- **AddEstablishment** - Ajouter un nouvel établissement
- **AddReview** - Ajouter un avis pour un établissement
- **EstablishmentDetail** - Voir les détails et avis d'un établissement
- **UserProfile** - Consulter le profil d'un utilisateur
- **UserSearch** - Barre de recherche pour trouver des amis

## 🔐 Sécurité

- Les mots de passe sont hachés avec bcryptjs
- Utilisation de JWT pour l'authentification
- Validation des tokens sur les routes protégées
- Protection contre les accès non autorisés

## 📝 Modèles de données

### User
- username (unique)
- email (unique)
- password (hachés)
- avatar
- bio
- location
- createdAt

### Establishment
- name
- type (restaurant, bar, activity)
- description
- latitude, longitude
- address
- website
- phone
- createdBy (référence User)
- averageRating
- totalReviews
- createdAt

### Review
- establishment (référence)
- author (référence User)
- rating (1-5)
- comment
- categories (food, service, ambiance, priceValue - chacun 1-5)
- visitDate
- createdAt, updatedAt

## 🐛 Troubleshooting

### Erreur de connexion MongoDB
- Vérifier que MongoDB est en cours d'exécution
- Vérifier la `MONGODB_URI` dans `.env`

### Erreur CORS
- Assurez-vous que le serveur backend est en cours d'exécution
- Vérifier que le `VITE_API_URL` est correct

### Erreur d'authentification
- Vérifier que le JWT_SECRET dans `.env` du serveur est défini
- Effacer le localStorage si vous avez des problèmes de token

## 📞 Support

Pour toute question ou problème, consultez les logs du serveur et du navigateur.

---

**Fait avec ❤️ pour noter les meilleurs endroits entre amis!**
