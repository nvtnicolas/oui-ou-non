# ✅ Checklist de Publication GitHub

Cette checklist vous guide étape par étape pour publier votre app sur GitHub.

---

## 📋 Avant de Commencer

### Prérequis
- [ ] Compte GitHub créé
- [ ] Git installé sur votre ordinateur
- [ ] APK compilé (app-debug.apk)
- [ ] Toute la documentation complétée

---

## 🎨 ÉTAPE 1 : Créer les Icônes

### Ce qu'il faut créer
- [ ] `assets/icon.png` (1024x1024 px)
- [ ] `assets/adaptive-icon.png` (1024x1024 px)
- [ ] `assets/splash.png` (1284x2778 px)

### Outils recommandés
- Canva (gratuit) : https://www.canva.com
- GIMP (gratuit) : https://www.gimp.org
- Figma (gratuit) : https://www.figma.com

### Design suggéré
- Couleur principale : Rouge/Orange (allergies = danger)
- Symbole : Code-barres ou allergie
- Simplicité : Facilement reconnaissable

📖 **Guide détaillé** : Voir [ICON_GUIDE.md](ICON_GUIDE.md)

**Une fois créé** :
```powershell
# Rebuild l'APK avec les icônes
npx expo prebuild --clean
cd android
.\gradlew assembleDebug --rerun-tasks
```

---

## 🔧 ÉTAPE 2 : Préparer les Fichiers

### Vérifier la documentation
- [ ] `README.md` : Remplacer `VOTRE_USERNAME` par votre pseudo GitHub
- [ ] `PUBLISH.md` : Remplacer `VOTRE_USERNAME`
- [ ] `CONTRIBUTING.md` : Remplacer `VOTRE_USERNAME`
- [ ] `ROADMAP.md` : Remplacer `VOTRE_USERNAME`
- [ ] `CHANGELOG.md` : Remplacer `VOTRE_USERNAME`

### PowerShell pour remplacer automatiquement
```powershell
$username = "VOTRE_PSEUDO_GITHUB"  # Remplacer par votre pseudo
$files = @("README.md", "PUBLISH.md", "CONTRIBUTING.md", "ROADMAP.md", "CHANGELOG.md", "SECURITY.md")

foreach ($file in $files) {
    (Get-Content $file) -replace 'VOTRE_USERNAME', $username | Set-Content $file
}
```

---

## 🗂️ ÉTAPE 3 : Initialiser Git

### Dans le terminal (PowerShell)
```powershell
# Aller dans le dossier du projet
cd "C:\Users\nicol\OneDrive\Documents\B3 Cyber\oui_ou_non"

# Initialiser Git
git init

# Configurer vos informations (première fois)
git config --global user.name "Votre Nom"
git config --global user.email "votre@email.com"

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - v1.0.0"
```

**Vérification** :
```powershell
git status
# Devrait afficher : "nothing to commit, working tree clean"
```

---

## 🌐 ÉTAPE 4 : Créer le Repository GitHub

### Sur GitHub (navigateur)
1. [ ] Aller sur https://github.com
2. [ ] Cliquer sur "+" en haut à droite
3. [ ] Choisir "New repository"
4. [ ] Remplir les informations :
   - **Nom** : `oui_ou_non` ou `allergen-scanner`
   - **Description** : "📱 App mobile gratuite de détection d'allergènes - 100% locale et RGPD compliant"
   - **Visibilité** : Public (recommandé)
   - **NE PAS** cocher "Initialize with README"
5. [ ] Cliquer sur "Create repository"

---

## 🚀 ÉTAPE 5 : Pousser le Code

### Lier et pousser vers GitHub
```powershell
# Remplacer VOTRE_USERNAME par votre pseudo GitHub
git remote add origin https://github.com/VOTRE_USERNAME/oui_ou_non.git

# Pousser le code
git branch -M main
git push -u origin main
```

**Si demandé** : Entrez vos identifiants GitHub

**Vérification** : Rafraîchir la page GitHub, le code devrait apparaître.

---

## 📦 ÉTAPE 6 : Créer une Release

### Sur GitHub (onglet Releases)
1. [ ] Cliquer sur "Releases" (à droite)
2. [ ] Cliquer sur "Create a new release"
3. [ ] Remplir les champs :
   - **Tag** : `v1.0.0`
   - **Target** : `main`
   - **Release title** : `🎉 Version 1.0.0 - Première Release`
   - **Description** :
   
```markdown
## 🎉 Première version officielle !

**Oui ou Non** est une application mobile gratuite et open-source pour détecter les allergènes dans les produits alimentaires.

### ✨ Fonctionnalités
- 📱 Scanner de codes-barres
- 🥜 42+ allergènes reconnus
- ➕ Ajout d'allergies personnalisées
- 🍬 Mode Diabète
- 📜 Historique des scans
- 🚨 Guide d'urgence
- 🔒 100% local - RGPD compliant

### 📥 Installation
1. Télécharger `app-debug.apk` ci-dessous
2. Activer "Sources inconnues" sur Android
3. Installer l'APK
4. Profiter !

### 🔐 Vérification
SHA256 : `E35173E911B97110E6A8875C163FC0261832F2A498FA63BEE65CB8C38F613414`

### 📚 Documentation
Voir le [README](https://github.com/VOTRE_USERNAME/oui_ou_non#readme) pour plus d'infos.

### ⚠️ Important
Cette version est un **build debug**. Parfait pour utilisation personnelle, mais non signé pour le Play Store.
```

4. [ ] **Uploader l'APK** :
   - Cliquer sur "Attach binaries"
   - Sélectionner `android\app\build\outputs\apk\debug\app-debug.apk`
   - Attendre l'upload complet

5. [ ] Cocher "Set as the latest release"
6. [ ] Cliquer sur "Publish release"

---

## 🎯 ÉTAPE 7 : Vérifications Finales

### Tester le téléchargement
- [ ] Copier le lien de téléchargement :
```
https://github.com/VOTRE_USERNAME/oui_ou_non/releases/download/v1.0.0/app-debug.apk
```

- [ ] Ouvrir ce lien dans un navigateur
- [ ] Vérifier que le téléchargement démarre

### Mettre à jour le README
Le README devrait maintenant afficher le bon lien de téléchargement automatiquement.

### Tester la page du projet
- [ ] Visiter `https://github.com/VOTRE_USERNAME/oui_ou_non`
- [ ] Vérifier que le README s'affiche correctement
- [ ] Vérifier les badges (si ajoutés)
- [ ] Tester les liens internes

---

## 📣 ÉTAPE 8 : Partager (Optionnel)

### Plateformes de partage
- [ ] Reddit : r/androidapps, r/opensource
- [ ] Twitter/X : Hashtags #OpenSource #Android #RGPD
- [ ] LinkedIn : Post sur votre profil
- [ ] Product Hunt : https://www.producthunt.com
- [ ] AlternativeTo : https://alternativeto.net

### Message type
```
🎉 Lancement de "Oui ou Non" - App gratuite de détection d'allergènes !

✅ 42+ allergènes reconnus
✅ 100% gratuit et open-source
✅ RGPD compliant (stockage local uniquement)
✅ Pas de pub, pas de tracking

📥 Télécharger : https://github.com/VOTRE_USERNAME/oui_ou_non

#OpenSource #Android #Allergie #RGPD #ViePrivée
```

---

## 🔄 ÉTAPE 9 : Futures Mises à Jour

### Process de mise à jour
1. Modifier le code
2. Tester les changements
3. Mettre à jour `CHANGELOG.md`
4. Incrémenter la version dans `app.json` et `package.json`
5. Rebuild l'APK
6. Commit et push
```powershell
git add .
git commit -m "Release v1.1.0 - Description des changements"
git push origin main
```
7. Créer une nouvelle release GitHub avec le nouvel APK
8. Annoncer sur les réseaux sociaux

---

## ❓ Aide

### Problèmes fréquents

**Git : "Permission denied"**
```powershell
# Utiliser HTTPS au lieu de SSH
git remote set-url origin https://github.com/VOTRE_USERNAME/oui_ou_non.git
```

**GitHub : "Large files"**
- Vérifiez que `node_modules/` et `android/build/` sont dans `.gitignore`
- Si nécessaire : `git rm -r --cached node_modules/`

**APK trop gros pour GitHub**
- Limite GitHub : 2 GB (vous êtes à 148 MB, donc OK)
- Si besoin : Utiliser Git LFS ou héberger ailleurs

---

## ✅ Checklist Complète

- [ ] Icônes créées
- [ ] APK rebuild avec icônes
- [ ] Documentation vérifiée (VOTRE_USERNAME remplacé)
- [ ] Git initialisé
- [ ] Repository GitHub créé
- [ ] Code poussé sur GitHub
- [ ] Release v1.0.0 créée
- [ ] APK uploadé
- [ ] Lien de téléchargement testé
- [ ] SHA256 vérifié
- [ ] README affiché correctement
- [ ] (Optionnel) Partagé sur les réseaux

---

## 🎉 Félicitations !

Votre app est maintenant **publique** et **téléchargeable** par tous !

### Prochaines étapes
1. Surveiller les issues GitHub
2. Répondre aux questions des utilisateurs
3. Accepter les contributions de la communauté
4. Planifier la v1.1.0 (voir [ROADMAP.md](ROADMAP.md))

### Ressources
- [Documentation GitHub](https://docs.github.com)
- [Guide des Releases](https://docs.github.com/en/repositories/releasing-projects-on-github)
- [Markdown Guide](https://www.markdownguide.org)

---

**Besoin d'aide ?** Créez une issue sur GitHub ou consultez [CONTRIBUTING.md](CONTRIBUTING.md)
