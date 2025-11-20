# 📚 Index de la Documentation

Bienvenue ! Ce fichier centralise **toute la documentation** du projet **Oui ou Non**.

---

## 🚀 Démarrage Rapide

**Je veux installer l'app** → [`README.md`](README.md) section "Installation"  
**Je veux publier sur GitHub** → [`PUBLICATION_CHECKLIST.md`](PUBLICATION_CHECKLIST.md)  
**Je veux contribuer** → [`CONTRIBUTING.md`](CONTRIBUTING.md)  
**J'ai un problème de sécurité** → [`SECURITY.md`](SECURITY.md)

---

## 📖 Documentation Utilisateur

### Pour Installer et Utiliser l'App

| Fichier | Description | Audience |
|---------|-------------|----------|
| [`README.md`](README.md) | 📱 Documentation principale avec guide d'utilisation | 👤 Utilisateurs |
| [`APK_INFO.md`](APK_INFO.md) | 📦 Détails sur l'APK, installation, vérification SHA256 | 👤 Utilisateurs |
| [`ICON_GUIDE.md`](ICON_GUIDE.md) | 🎨 Guide pour créer les icônes de l'app | 🛠️ Créateurs |

---

## 👨‍💻 Documentation Développeur

### Pour Contribuer au Projet

| Fichier | Description | Audience |
|---------|-------------|----------|
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | 🤝 Guide complet de contribution (setup, standards, workflow) | 👨‍💻 Développeurs |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | 📜 Code de conduite de la communauté | 👥 Tous |
| [`SECURITY.md`](SECURITY.md) | 🔒 Politique de sécurité et rapports de vulnérabilités | 🛡️ Sécurité |

---

## 📋 Gestion de Projet

### Publication et Versioning

| Fichier | Description | Audience |
|---------|-------------|----------|
| [`PUBLISH.md`](PUBLISH.md) | 🌐 Guide étape par étape pour publier sur GitHub | 📤 Mainteneurs |
| [`PUBLICATION_CHECKLIST.md`](PUBLICATION_CHECKLIST.md) | ✅ Checklist interactive pour la publication complète | 📤 Mainteneurs |
| [`CHANGELOG.md`](CHANGELOG.md) | 📋 Historique des versions et modifications | 📊 Tous |
| [`ROADMAP.md`](ROADMAP.md) | 🗺️ Vision à long terme et fonctionnalités futures | 🔮 Planification |

### Informations Projet

| Fichier | Description | Audience |
|---------|-------------|----------|
| [`PROJECT_SUMMARY.md`](PROJECT_SUMMARY.md) | 📊 Récapitulatif complet du projet (stats, structure, état) | 🎯 Vue d'ensemble |
| [`LICENSE`](LICENSE) | ⚖️ Licence MIT du projet | ⚖️ Légal |
| [`BADGES.md`](BADGES.md) | 🏷️ Badges pour embellir le README | 🎨 Présentation |

---

## 🛠️ Configuration Technique

### Fichiers de Configuration

| Fichier | Description | Usage |
|---------|-------------|-------|
| `package.json` | 📦 Dépendances npm et scripts | Configuration |
| `app.json` | ⚙️ Configuration Expo | Configuration |
| `metro.config.js` | 🔧 Configuration Metro Bundler | Build |
| `babel.config.js` | 🔄 Configuration Babel | Build |
| `.gitignore` | 🚫 Fichiers exclus de Git | Git |

### Fichiers Android

| Fichier/Dossier | Description | Usage |
|-----------------|-------------|-------|
| `android/` | 🤖 Configuration native Android | Build Android |
| `android/app/build/outputs/apk/debug/app-debug.apk` | 📱 APK compilé (147.98 MB) | Distribution |

---

## 💻 Code Source

### Structure de l'Application

| Fichier/Dossier | Description | Technologie |
|-----------------|-------------|-------------|
| `App.js` | 🚪 Point d'entrée principal de l'app | React Native |
| `index.js` | 🔑 Entry point standalone (sans Expo Go) | React Native |
| `screens/ScannerScreen.js` | 📷 Écran de scan de codes-barres | expo-camera |
| `screens/AllergiesScreen.js` | 🥜 Écran de gestion des allergies | AsyncStorage |
| `screens/HistoryScreen.js` | 📜 Écran d'historique des scans | AsyncStorage |
| `screens/GuideScreen.js` | 🚨 Écran du guide d'urgence | React Native |
| `services/openFoodFactsService.js` | 🌐 Service API Open Food Facts | Axios |

---

## 🎨 Assets et Templates

### GitHub

| Fichier | Description | Usage |
|---------|-------------|-------|
| `.github/FUNDING.yml` | 💰 Configuration de sponsoring (optionnel) | GitHub Sponsors |
| `.github/ISSUE_TEMPLATE/bug_report.md` | 🐛 Template pour signaler un bug | Issues GitHub |
| `.github/ISSUE_TEMPLATE/feature_request.md` | ✨ Template pour proposer une fonctionnalité | Issues GitHub |

### Visuels (À créer)

| Fichier | Taille | Usage |
|---------|--------|-------|
| `assets/icon.png` | 1024x1024 | Icône principale de l'app |
| `assets/adaptive-icon.png` | 1024x1024 | Icône adaptative Android |
| `assets/splash.png` | 1284x2778 | Écran de démarrage |

---

## 📊 Statistiques du Projet

### Documentation
- **Fichiers Markdown** : 14
- **Guides utilisateur** : 3
- **Guides développeur** : 3
- **Gestion de projet** : 5
- **Templates** : 3

### Code Source
- **Écrans React Native** : 4
- **Services** : 1
- **Entry points** : 2
- **Configuration** : 5

### Build
- **APK Debug** : 147.98 MB
- **Bundle JS** : 1.34 MB
- **Vulnérabilités** : 0

---

## 🔍 Recherche Rapide

### Par Besoin

**Je cherche...**
- **Comment installer** → README.md
- **Comment contribuer** → CONTRIBUTING.md
- **Les versions** → CHANGELOG.md
- **Le futur du projet** → ROADMAP.md
- **Les règles de sécurité** → SECURITY.md
- **La licence** → LICENSE
- **Comment publier** → PUBLICATION_CHECKLIST.md
- **Les badges** → BADGES.md
- **Les icônes** → ICON_GUIDE.md
- **L'APK** → APK_INFO.md
- **Vue d'ensemble** → PROJECT_SUMMARY.md

### Par Rôle

**👤 Utilisateur Final**
1. README.md
2. APK_INFO.md
3. SECURITY.md (section RGPD)

**👨‍💻 Développeur**
1. CONTRIBUTING.md
2. CODE_OF_CONDUCT.md
3. SECURITY.md
4. PROJECT_SUMMARY.md

**📤 Mainteneur**
1. PUBLICATION_CHECKLIST.md
2. PUBLISH.md
3. CHANGELOG.md
4. ROADMAP.md

**🎨 Designer**
1. ICON_GUIDE.md
2. BADGES.md
3. README.md (screenshots)

---

## 📞 Support

### Problèmes et Questions

| Type | Où aller ? |
|------|-----------|
| 🐛 Bug | [Issues GitHub](https://github.com/VOTRE_USERNAME/oui_ou_non/issues) avec template bug_report.md |
| ✨ Feature | [Issues GitHub](https://github.com/VOTRE_USERNAME/oui_ou_non/issues) avec template feature_request.md |
| 🔒 Sécurité | SECURITY.md → Process de rapport sécurisé |
| 💬 Discussion | [Discussions GitHub](https://github.com/VOTRE_USERNAME/oui_ou_non/discussions) |
| 📖 Documentation | Ce fichier INDEX.md ou README.md |

---

## ✅ Checklist Avant Publication

Avant de publier sur GitHub, vérifiez que vous avez :

- [ ] Lu le README.md
- [ ] Suivi la PUBLICATION_CHECKLIST.md
- [ ] Créé les icônes (ICON_GUIDE.md)
- [ ] Remplacé "VOTRE_USERNAME" dans tous les fichiers
- [ ] Testé l'APK sur un appareil Android
- [ ] Vérifié l'absence de vulnérabilités (SECURITY.md)
- [ ] Compris la licence MIT (LICENSE)
- [ ] Accepté le CODE_OF_CONDUCT.md

---

## 🎯 Ordre de Lecture Recommandé

### Pour Débutants
1. **README.md** - Comprendre le projet
2. **PUBLICATION_CHECKLIST.md** - Publier étape par étape
3. **ICON_GUIDE.md** - Créer les icônes
4. **APK_INFO.md** - Distribuer l'APK

### Pour Développeurs
1. **README.md** - Vue d'ensemble
2. **PROJECT_SUMMARY.md** - Détails techniques
3. **CONTRIBUTING.md** - Standards de contribution
4. **CODE_OF_CONDUCT.md** - Règles communautaires
5. **SECURITY.md** - Principes de sécurité

### Pour Mainteneurs
1. **PROJECT_SUMMARY.md** - État actuel
2. **ROADMAP.md** - Vision future
3. **CHANGELOG.md** - Historique
4. **PUBLISH.md** - Process de publication
5. **CONTRIBUTING.md** - Gérer les contributions

---

## 🔄 Mises à Jour

Ce fichier INDEX.md est maintenu à jour à chaque ajout de documentation.

**Dernière mise à jour** : 19 novembre 2025  
**Version** : 1.0.0

---

## 🎉 Contribution à la Documentation

La documentation peut toujours être améliorée !

**Pour contribuer** :
1. Fork le projet
2. Modifiez les fichiers Markdown
3. Testez les liens
4. Soumettez une Pull Request

Voir [`CONTRIBUTING.md`](CONTRIBUTING.md) pour plus de détails.

---

**Navigation** : [🏠 Retour au README](README.md) | [📋 Checklist Publication](PUBLICATION_CHECKLIST.md) | [🚀 Roadmap](ROADMAP.md)
