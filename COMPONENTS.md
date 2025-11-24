# 📱 Architecture des composants

## Vue d'ensemble

```
App (Authentification)
└── AuthProvider
    └── AppContent
        ├── Login / Register
        └── Home
            ├── Header (UserMenu, UserSearch)
            ├── MapView (Leaflet)
            ├── EstablishmentDetail (sidebar)
            │   └── Reviews list
            ├── AddEstablishment (modal)
            ├── AddReview (modal)
            └── UserProfile (modal)
```

## Composants détaillés

### 🔐 Authentification

#### `AuthContext.jsx`
- Gère l'état d'authentification global
- Stocke le JWT dans localStorage
- Fournit les méthodes `login()`, `register()`, `logout()`

#### `useAuth.js`
- Hook pour accéder au contexte d'authentification
- À utiliser dans tous les composants ayant besoin de l'auth

#### `Login.jsx` / `Register.jsx`
- Formulaires d'authentification
- Valide les entrées
- Affiche les messages d'erreur

### 🗺️ Carte et établissements

#### `MapView.jsx`
- Affiche une carte Leaflet OpenStreetMap
- Gère les marqueurs pour chaque établissement
- Permet de cliquer pour ajouter un nouvel établissement
- Propriétés:
  - `onMarkerClick`: callback quand on clique sur un marqueur
  - `onAddPlace`: callback pour ajouter un établissement
  - `refreshTrigger`: force un refresh de la carte

#### `EstablishmentDetail.jsx`
- Affiche les détails d'un établissement (sidebar)
- Liste les avis avec notations
- Montre l'utilisateur qui a ajouté le lieu
- Propriétés:
  - `establishment`: l'établissement à afficher
  - `onClose`: callback pour fermer
  - `onReviewAdded`: callback quand un avis est ajouté

### ➕ Ajouter du contenu

#### `AddEstablishment.jsx`
- Modal pour ajouter un nouvel établissement
- Champs: nom, type, description, adresse, téléphone, website
- Utilisé pour créer des restaurants/bars/activités

#### `AddReview.jsx`
- Modal pour ajouter un avis
- Notation globale (1-5 étoiles)
- Notations par catégorie:
  - Food/Service/Ambiance/Price-Value
- Commentaire libre
- Propriétés:
  - `establishmentId`: ID de l'établissement noté
  - `onReviewAdded`: callback après ajout
  - `onClose`: fermer la modal

### 👥 Utilisateurs

#### `UserSearch.jsx`
- Barre de recherche d'utilisateurs
- Recherche en temps réel (debounce 300ms)
- Affiche les résultats avec avatar et email
- Propriétés:
  - `onUserSelect`: callback quand on clique sur un utilisateur

#### `UserProfile.jsx`
- Affiche le profil d'un utilisateur
- Statistiques: nombre d'avis, lieux ajoutés, note moyenne
- Liste les 5 derniers avis de l'utilisateur
- Propriétés:
  - `userId`: ID de l'utilisateur
  - `onClose`: fermer la modal

### 🏠 Page principale

#### `Home.jsx`
- Container principal de l'application
- Gère l'état des modals et sélections
- Intègre tous les composants
- Logique:
  - Affiche/masque les modals selon les interactions
  - Rafraîchit la carte quand un établissement est ajouté
  - Gère la permission d'ajouter (login requis)

## 🎨 Styles CSS

### Organisation des styles
- Chaque composant a son fichier CSS associé
- Variantes de couleur par type d'établissement:
  - Restaurant: `#FF6B6B` (rouge)
  - Bar: `#4ECDC4` (turquoise)
  - Activity: `#FFE66D` (jaune)
- Couleur primaire: `#667eea` (bleu/violet)

## 📡 API Integration

### Appels API par composant

```javascript
// Login/Register
authAPI.login(data)
authAPI.register(data)

// Établissements
establishmentAPI.getAll()
establishmentAPI.getById(id)
establishmentAPI.create(data)
establishmentAPI.update(id, data)
establishmentAPI.delete(id)

// Avis
reviewAPI.create(data)
reviewAPI.getByEstablishment(id)
reviewAPI.update(id, data)
reviewAPI.delete(id)

// Utilisateurs
userAPI.search(q)
userAPI.getProfile(id)
userAPI.getCurrentProfile()
userAPI.updateProfile(id, data)
```

## 🔄 Flux de données

### Ajouter un établissement
1. L'utilisateur clique sur la carte
2. `MapView` appelle `onAddPlace(lat, lng)`
3. `Home` affiche `AddEstablishment`
4. L'utilisateur remplit le formulaire
5. `AddEstablishment` fait un POST via `establishmentAPI.create()`
6. Appelle `onEstablishmentAdded`
7. `Home` incrmente `refreshMapTrigger` pour mettre à jour la carte

### Ajouter un avis
1. L'utilisateur ouvre un établissement
2. Clique "Add Review"
3. `AddReview` modal s'affiche
4. Soumet le formulaire
5. POST via `reviewAPI.create()`
6. `EstablishmentDetail` rafraîchit les avis

### Rechercher un utilisateur
1. L'utilisateur tape dans `UserSearch`
2. Debounce de 300ms
3. GET via `userAPI.search(query)`
4. Affiche les résultats
5. Clic sur un résultat appelle `onUserSelect()`
6. `Home` affiche `UserProfile`

## 🎯 Bonnes pratiques

1. **État local vs global**
   - État global: authentification, infos utilisateur
   - État local: UI states (modals, selections)

2. **Gestion d'erreurs**
   - Afficher les messages d'erreur à l'utilisateur
   - Loguer les erreurs serveur

3. **Performance**
   - Debouncing pour la recherche
   - Lazy loading si nécessaire
   - Utiliser le refreshTrigger au lieu de recharger complètement

4. **Accessibilité**
   - Labels pour les inputs
   - Boutons avec aria-labels
   - Navigation au clavier

---

**Modification d'un composant? Mettez à jour ce fichier!**
