@echo off
REM Script pour démarrer l'application en développement sur Windows

echo.
echo 🚀 Démarrage de Places Rating...
echo.

REM Vérifier que les dépendances sont installées
if not exist "node_modules" (
    echo 📦 Installation des dépendances frontend...
    call npm install
)

if not exist "server\node_modules" (
    echo 📦 Installation des dépendances backend...
    cd server
    call npm install
    cd ..
)

echo.
echo ✅ Prérequis vérifiés
echo.
echo Démarrage des serveurs...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.

REM Démarrer le serveur backend en arrière-plan
cd server
echo 🟢 Démarrage du serveur backend...
start cmd /k npm start
cd ..

REM Petite pause pour laisser le backend démarrer
timeout /t 2

REM Démarrer le frontend
echo 🟡 Démarrage du serveur frontend...
cmd /k npm start
