# Guide de Publication sur GitHub

## Étapes pour publier le projet

### 1. Créer un repository sur GitHub

1. Allez sur https://github.com/new
2. Nom du repository : `oui_ou_non`
3. Description : `🏥 Application mobile gratuite pour scanner les produits alimentaires et détecter vos allergènes`
4. Cochez "Public"
5. NE PAS initialiser avec README (on a déjà le nôtre)
6. Cliquez sur "Create repository"

### 2. Initialiser Git localement

```bash
# Dans le dossier du projet
cd "C:\Users\nicol\OneDrive\Documents\B3 Cyber\oui_ou_non"

# Initialiser git
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "🎉 Initial commit - Application Oui ou Non v1.0.0"

# Lier au repository GitHub (remplacez VOTRE_USERNAME)
git remote add origin https://github.com/VOTRE_USERNAME/oui_ou_non.git

# Pousser le code
git branch -M main
git push -u origin main
```

### 3. Créer une Release avec l'APK

1. **Renommer l'APK** pour la release :
```bash
cd android/app/build/outputs/apk/debug
copy app-debug.apk oui-ou-non-v1.0.0.apk
```

2. **Sur GitHub** :
   - Allez dans votre repository
   - Cliquez sur "Releases" (à droite)
   - Cliquez sur "Create a new release"
   - Tag version : `v1.0.0`
   - Release title : `🎉 Version 1.0.0 - Première release`
   - Description :
   ```markdown
   ## 🎉 Première version stable !
   
   ### ✨ Fonctionnalités
   - 📷 Scanner de codes-barres
   - 🏥 42+ allergènes prédéfinis
   - ➕ Allergènes personnalisés
   - 📊 Mode diabète
   - 📝 Historique
   - 🚨 Guide d'urgence
   - 🔒 100% local et RGPD compliant
   
   ### 📱 Installation
   Téléchargez le fichier APK ci-dessous et installez-le sur votre Android.
   
   ### ⚠️ Note de sécurité
   L'APK n'est pas signée pour le Play Store car l'app est gratuite et open-source.
   Vous devrez autoriser l'installation depuis des sources inconnues.
   ```
   - Attachez le fichier `oui-ou-non-v1.0.0.apk`
   - Cliquez sur "Publish release"

### 4. Mettre à jour le README

Dans le README.md, remplacez `VOTRE_USERNAME` par votre vrai nom d'utilisateur GitHub.

### 5. Ajouter une icône GitHub

Créez un fichier `.github/FUNDING.yml` (optionnel) :
```yaml
# Ces informations permettent d'afficher un bouton "Sponsor" sur GitHub
github: [VOTRE_USERNAME]
```

### 6. Ajouter des topics au repository

Sur GitHub, dans votre repository :
- Cliquez sur ⚙️ (à côté de About)
- Ajoutez les topics : `react-native`, `expo`, `allergens`, `scanner`, `health`, `mobile-app`, `rgpd`, `open-source`, `android`

## 📝 Commandes Git utiles

```bash
# Vérifier le statut
git status

# Ajouter des fichiers modifiés
git add .

# Créer un commit
git commit -m "✨ Description du changement"

# Pousser les changements
git push

# Créer une nouvelle branche
git checkout -b feature/nouvelle-fonctionnalite

# Revenir à main
git checkout main
```

## 🔄 Pour les mises à jour futures

1. Modifiez le code
2. Mettez à jour la version dans `package.json` et `app.json`
3. Recompilez l'APK
4. Créez un nouveau commit
5. Créez une nouvelle release avec la nouvelle APK

## 📱 Lien de téléchargement direct

Après avoir créé la release, le lien de téléchargement sera :
```
https://github.com/VOTRE_USERNAME/oui_ou_non/releases/latest/download/oui-ou-non-v1.0.0.apk
```

Ou pour toujours pointer vers la dernière version :
```
https://github.com/VOTRE_USERNAME/oui_ou_non/releases/latest
```
