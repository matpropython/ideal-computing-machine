# 🗺️ Places Rating - Application de notation d'établissements

Une application web moderne pour noter et partager des avis sur les établissements (restaurants, bars, activités) avec vos amis grâce à une interface cartographique interactive.

## ✨ Caractéristiques principales

- 🗺️ **Carte interactive** - Visualisez les établissements sur une carte OpenStreetMap
- 👥 **Système social** - Connectez-vous et consultez les profils de vos amis
- ⭐ **Avis détaillés** - Notez les établissements avec commentaires et évaluations
- 🔍 **Recherche** - Trouvez facilement vos amis
- 📊 **Statistiques** - Suivez vos avis

## 🚀 Démarrage rapide

### Linux/Mac
```bash
chmod +x start.sh
./start.sh
```

### Windows
```bash
start.bat
```

### Manuel
```bash
# Backend
cd server && npm install && npm start

# Frontend (autre terminal)
npm install && npm start
```

Accédez à: **http://localhost:3000**

## 📋 Prérequis

- Node.js 16+
- MongoDB
- Ports 3000 et 5000 libres

## 📚 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Installation détaillée
- [QUICKSTART.md](./QUICKSTART.md) - Démarrage rapide
- [COMPONENTS.md](./COMPONENTS.md) - Architecture

## 🛠️ Stack

- **Frontend**: React 18, Leaflet, Axios
- **Backend**: Express.js, MongoDB, JWT
- **Sécurité**: Bcryptjs, JWT tokens

## 🎯 Utilisation

1. Créer un compte
2. Cliquer sur la carte pour ajouter un lieu
3. Ajouter un avis
4. Chercher des amis

## 📞 Support

Consultez la documentation pour des solutions.

---

**Profitez bien de Places Rating! 🗺️⭐**
