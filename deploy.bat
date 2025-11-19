@echo off
echo 🌐 Déploiement du Portfolio Aubin Charles Houzanme...
echo.

echo 📦 Installation des dépendances...
npm install

echo 🏗️  Construction du projet...
npm run build

if %errorlevel% equ 0 (
    echo ✅ Construction réussie!
    echo.
    echo 🚀 Déploiement sur Vercel...
    vercel --prod
) else (
    echo ❌ Erreur lors de la construction
    pause
    exit 1
)

echo.
echo 🎉 Déploiement terminé!
echo 📍 Votre portfolio est en ligne!
pause