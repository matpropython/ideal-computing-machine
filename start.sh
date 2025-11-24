#!/bin/bash

# Script pour démarrer l'application en développement

echo "🚀 Démarrage de Places Rating..."
echo ""

# Vérifier que les dépendances sont installées
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances frontend..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "📦 Installation des dépendances backend..."
    cd server && npm install && cd ..
fi

echo ""
echo "✅ Prérequis vérifiés"
echo ""
echo "Démarrage des serveurs..."
echo "Frontend: http://localhost:3000"
echo "Backend: http://localhost:5000"
echo ""

# Démarrer le serveur backend en arrière-plan
cd server
echo "🟢 Démarrage du serveur backend..."
npm start &
BACKEND_PID=$!
cd ..

# Petite pause pour laisser le backend démarrer
sleep 2

# Démarrer le frontend
echo "🟡 Démarrage du serveur frontend..."
npm start

# Nettoyage à l'arrêt
trap "kill $BACKEND_PID" EXIT
