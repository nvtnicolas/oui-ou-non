# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à **Oui ou Non** ! Toute contribution est bienvenue.

## 📋 Table des Matières
- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Configuration de Développement](#configuration-de-développement)
- [Processus de Soumission](#processus-de-soumission)
- [Standards de Code](#standards-de-code)
- [Principes du Projet](#principes-du-projet)

## 📜 Code de Conduite

Ce projet adhère à un code de conduite simple :
- 🤝 Soyez respectueux et constructif
- 💡 Accueillez les nouvelles idées
- 🐛 Aidez à résoudre les problèmes
- 📚 Partagez vos connaissances

## 🚀 Comment Contribuer

### Signaler des Bugs
1. Vérifiez que le bug n'a pas déjà été signalé dans [Issues](https://github.com/VOTRE_USERNAME/oui_ou_non/issues)
2. Utilisez le template "Bug Report"
3. Incluez des étapes de reproduction claires
4. Ajoutez des captures d'écran si possible

### Suggérer des Fonctionnalités
1. Vérifiez que la fonctionnalité n'existe pas déjà
2. Utilisez le template "Feature Request"
3. Expliquez le problème résolu
4. **Important** : Assurez-vous que la fonctionnalité respecte le principe de vie privée (stockage local uniquement)

### Proposer du Code
1. Fork le repository
2. Créez une branche (`git checkout -b feature/ma-fonctionnalite`)
3. Commitez vos changements (`git commit -m 'Ajout de ma fonctionnalité'`)
4. Pushez vers votre fork (`git push origin feature/ma-fonctionnalite`)
5. Ouvrez une Pull Request

## 🛠️ Configuration de Développement

### Prérequis
- Node.js 18+
- npm ou yarn
- Android Studio (pour tester l'APK)
- Git

### Installation
```bash
# Cloner le repository
git clone https://github.com/VOTRE_USERNAME/oui_ou_non.git
cd oui_ou_non

# Installer les dépendances
npm install

# Lancer en mode développement
npm start

# Dans un autre terminal, lancer l'app Android
npm run android
```

### Structure du Projet
```
oui_ou_non/
├── App.js              # Point d'entrée principal
├── index.js            # Entry point standalone
├── screens/            # Écrans de l'app
│   ├── ScannerScreen.js
│   ├── AllergiesScreen.js
│   ├── HistoryScreen.js
│   └── GuideScreen.js
├── assets/             # Icons et images
├── android/            # Configuration Android
└── package.json
```

## 📝 Processus de Soumission

### Pull Requests
Avant de soumettre une PR :
- ✅ Testez votre code sur un appareil Android réel
- ✅ Vérifiez qu'il n'y a pas de nouvelles vulnérabilités (`npm audit`)
- ✅ Assurez-vous que l'app respecte le principe de vie privée
- ✅ Documentez les changements importants
- ✅ Mettez à jour le README si nécessaire

### Checklist PR
```markdown
- [ ] Mon code respecte les standards du projet
- [ ] J'ai testé sur un appareil Android
- [ ] Aucune nouvelle vulnérabilité (`npm audit`)
- [ ] Aucune donnée envoyée à des serveurs externes
- [ ] J'ai mis à jour la documentation si nécessaire
- [ ] L'app fonctionne en mode standalone (sans Expo Go)
```

## 💻 Standards de Code

### JavaScript/React Native
- Utilisez des composants fonctionnels avec hooks
- Préférez `const` à `let` quand possible
- Commentez le code complexe
- Nommage explicite des variables et fonctions

### Exemple
```javascript
// ✅ Bon
const [selectedAllergens, setSelectedAllergens] = useState([]);

// ❌ Éviter
let data = [];
```

### Git Commits
- Utilisez des messages clairs et descriptifs
- Préfixez avec le type : `feat:`, `fix:`, `docs:`, `refactor:`
- Écrivez en français ou anglais (cohérent avec le projet)

```bash
# ✅ Bon
git commit -m "feat: Ajout du support des codes-barres UPC-A"
git commit -m "fix: Correction du crash lors du scan d'un produit inconnu"

# ❌ Éviter
git commit -m "update"
git commit -m "corrections"
```

## 🎯 Principes du Projet

### 🔒 Vie Privée AVANT Tout
- **AUCUNE** donnée personnelle ne doit être envoyée à des serveurs externes
- Stockage local uniquement (AsyncStorage)
- Requêtes API anonymes uniquement
- Pas de tracking, analytics, ou publicité

### 💰 Gratuit et Open Source
- L'app doit rester 100% gratuite
- Pas de monétisation (pas de pub, pas d'achats in-app)
- Code ouvert et auditable

### ♿ Accessibilité
- Interface simple et intuitive
- Support de grandes tailles de police
- Contrastes respectant les normes WCAG

### 🌍 Internationalization (Futur)
- Actuellement en français
- Architecture prête pour i18n (à implémenter)

## 🐛 Déboguer

### Logs
```bash
# Voir les logs Android
npx react-native log-android

# Build de debug
cd android
.\gradlew assembleDebug
```

### Problèmes Courants
- **Erreur Metro** : `npx react-native start --reset-cache`
- **Build échoue** : `cd android; .\gradlew clean`
- **Dépendances** : `rm -rf node_modules; npm install`

## 📞 Questions ?

- 💬 Ouvrez une [Discussion GitHub](https://github.com/VOTRE_USERNAME/oui_ou_non/discussions)
- 🐛 Créez une [Issue](https://github.com/VOTRE_USERNAME/oui_ou_non/issues)
- 📧 Contactez via GitHub

## 🙏 Remerciements

Merci à tous les contributeurs qui aident à rendre cette app meilleure !

---

**Note** : En contribuant, vous acceptez que vos contributions soient sous licence MIT.
