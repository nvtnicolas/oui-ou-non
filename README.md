# 🏥 Oui ou Non - Scanner d'Allergènes

> **Application mobile gratuite** pour scanner les produits alimentaires et détecter vos allergènes instantanément.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Platform](https://img.shields.io/badge/Platform-Android-green.svg)](https://www.android.com/)
[![RGPD Compliant](https://img.shields.io/badge/RGPD-Compliant-blue.svg)](https://gdpr.eu/)

## 📱 Téléchargement Direct

**[⬇️ Télécharger l'APK (v1.0.0)](https://github.com/VOTRE_USERNAME/oui_ou_non/releases/latest/download/oui-ou-non.apk)**

### 📲 Comment installer ?

1. **Téléchargez le fichier APK** depuis le lien ci-dessus sur votre téléphone Android
2. **Autorisez l'installation depuis des sources inconnues** :
   - Paramètres → Sécurité → Cochez "Sources inconnues" ✅
   - OU lors de l'installation, cliquez sur "Autoriser cette source"
3. **Ouvrez le fichier APK** téléchargé et appuyez sur "Installer"
4. **Lancez l'application** "Oui ou Non" depuis vos applications

> ⚠️ **Note de sécurité** : L'application n'est pas sur le Google Play Store car elle est 100% gratuite, open-source et sans publicité. Vous pouvez vérifier le code source sur GitHub.

## ✨ Fonctionnalités

- 📷 **Scanner de codes-barres** : Scannez n'importe quel produit alimentaire (EAN-13, EAN-8, UPC-A, Code-128)
- 🏥 **42+ allergènes prédéfinis** : Tous les allergènes majeurs de l'UE + additifs dangereux
- ➕ **Allergènes personnalisés** : Ajoutez vos propres allergies ou intolérances avec mots-clés
- 🏷️ **10 catégories** : Céréales, fruits de mer, additifs, protéines animales, légumes, fruits, etc.
- 📊 **Analyse du sucre** : Mode diabète pour surveiller la teneur en sucre
- 📝 **Historique** : Consultez vos 50 derniers scans
- 🚨 **Guide d'urgence** : Numéros d'urgence (15, 112, 18) et conseils en cas de réaction allergique
- 🔒 **100% Local** : Toutes vos données restent sur votre téléphone

## 🔒 Confidentialité & RGPD

### ✅ Conformité RGPD

- ✅ **Toutes vos données restent sur votre téléphone** (stockage local via AsyncStorage)
- ✅ **Aucun compte utilisateur requis**
- ✅ **Aucune collecte de données personnelles**
- ✅ **Aucun tracker publicitaire**
- ✅ **Aucune connexion internet requise** pour gérer vos allergènes
- ✅ **Code source ouvert** : Vous pouvez vérifier exactement ce que fait l'application

### 🌐 Utilisation d'API Externe

L'application utilise **l'API Open Food Facts** (https://world.openfoodfacts.org/) **uniquement lors du scan** pour :
- Récupérer les informations nutritionnelles des produits scannés
- Analyser la liste des ingrédients

**Données envoyées** : Uniquement le code-barres du produit scanné  
**Données reçues** : Informations publiques du produit (nom, ingrédients, nutriments)  
**Politique de confidentialité Open Food Facts** : https://world.openfoodfacts.org/privacy

> 💡 Open Food Facts est une base de données collaborative et ouverte, gérée par une association à but non lucratif française. Les données sont publiques et anonymes.

**Fonctionnement hors ligne** : Vos allergènes, historique et paramètres fonctionnent sans internet. Seul le scan nécessite une connexion pour interroger la base de données.

## 📋 Liste des Allergènes

### 🇪🇺 Allergènes Majeurs UE (14 obligatoires)
- Céréales contenant du gluten (blé, seigle, orge, avoine, épeautre, kamut)
- Crustacés et produits à base de crustacés
- Œufs et produits à base d'œufs
- Poissons et produits à base de poissons
- Arachides et produits à base d'arachide
- Soja et produits à base de soja
- Lait et produits à base de lait (lactose)
- Fruits à coque (amandes, noisettes, noix, cajou, pécan, etc.)
- Céleri et produits à base de céleri
- Moutarde et produits à base de moutarde
- Graines de sésame et produits à base de sésame
- Anhydride sulfureux et sulfites (SO2) > 10 mg/kg
- Lupin et produits à base de lupin
- Mollusques et produits à base de mollusques

### ⚗️ Additifs Alimentaires Surveillés (E100-E900)
- **E102** (Tartrazine - colorant jaune)
- **E104, E110, E122, E124, E129** (Colorants azoïques)
- **E211-E213** (Benzoates - conservateurs)
- **E220-E228** (Sulfites - conservateurs)
- **E249-E252** (Nitrites/Nitrates - conservateurs)
- **E310-E312** (Gallates - antioxydants)
- **E320-E321** (BHA/BHT - antioxydants)
- **E621** (Glutamate monosodique - exhausteur)
- **E951** (Aspartame - édulcorant)
- Et 20+ autres additifs...

### 🍎 Autres Allergènes Courants
- **Fruits tropicaux** : Kiwi, mangue, avocat, papaye, ananas
- **Latex** (allergie croisée avec kiwi, avocat, banane)
- **Viandes** : Bœuf, porc, poulet, agneau
- **Légumes** : Tomate, carotte, oignon, ail, poivron
- **Épices** : Cumin, coriandre, paprika, curry, gingembre, cannelle

**+ Possibilité d'ajouter vos propres allergènes avec mots-clés personnalisés !**

## 🛠️ Technologies

- **React Native 0.81.5** avec **Expo SDK 54**
- **expo-camera 17.0.9** : Scanner de codes-barres multi-formats
- **AsyncStorage 2.2.0** : Stockage local sécurisé et persistant
- **React Navigation 6.x** : Navigation fluide entre écrans
- **Axios 1.7.0** : Requêtes API optimisées
- **5 Bases de données** : Open Food Facts (FR + World), Open Beauty Facts, UPC ItemDB, Open GTIN

## 🚀 Développement

### Prérequis

- Node.js 18+ (recommandé : 20 LTS)
- npm 9+ ou yarn
- Android Studio (pour build APK natif)
- Git

### Installation pour développement

```bash
# Cloner le repository
git clone https://github.com/VOTRE_USERNAME/oui_ou_non.git
cd oui_ou_non

# Installer les dépendances
npm install

# Générer le projet natif Android
npx expo prebuild

# Lancer en mode développement (nécessite Expo Go sur téléphone)
npm start
```

### Build APK standalone

```bash
# 1. Générer le bundle JavaScript
npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res

# 2. Compiler l'APK
cd android
./gradlew assembleDebug

# 3. L'APK sera dans : 
# android/app/build/outputs/apk/debug/app-debug.apk
```

### Structure du projet

```
oui_ou_non/
├── App.js                      # Navigation principale (Bottom Tabs + Stack)
├── index.js                    # Point d'entrée standalone
├── metro.config.js             # Configuration Metro bundler
├── screens/
│   ├── ScannerScreen.js        # Scan de code-barres avec Camera
│   ├── ProductResultScreen.js  # Affichage résultat + alertes allergènes
│   ├── AllergiesScreen.js      # Sélection allergènes + catégories + custom
│   ├── HistoryScreen.js        # Historique des 50 derniers scans
│   └── GuideScreen.js          # Guide urgence + numéros d'urgence
├── services/
│   ├── productAPI.js           # 5 APIs produits + détection allergènes
│   └── storage.js              # AsyncStorage (allergies, diabète, historique)
├── android/                    # Projet Android natif (généré)
├── package.json
└── app.json                    # Configuration Expo
```

## 📸 Captures d'écran

*(À ajouter : screenshots de l'application)*

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. **Fork** le projet
2. Créez votre branche (`git checkout -b feature/NouvelleFonctionnalite`)
3. Committez vos changements (`git commit -m 'Ajout d'une nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/NouvelleFonctionnalite`)
5. Ouvrez une **Pull Request**

### Idées de contributions

- ✨ Ajout de nouveaux allergènes
- 🌍 Traductions (anglais, espagnol, etc.)
- 🎨 Amélioration de l'interface
- 📊 Statistiques de consommation
- 🔔 Notifications pour allergènes critiques
- 📷 OCR pour lire les ingrédients (pas seulement code-barres)

## ⚠️ Avertissement Médical

**Cette application est un outil d'aide et ne remplace EN AUCUN CAS :**

- ❌ Un diagnostic médical professionnel
- ❌ Les conseils personnalisés de votre allergologue
- ❌ La lecture attentive des étiquettes alimentaires
- ❌ Les tests allergiques médicaux

**En cas de doute :**
- Consultez toujours un médecin
- Lisez attentivement les étiquettes
- En cas de réaction allergique sévère, appelez le **15** (SAMU) immédiatement

## 📝 Licence

Ce projet est sous licence **MIT** - voir le fichier [LICENSE](LICENSE) pour plus de détails.

### Vous êtes libre de :
- ✅ Utiliser l'application gratuitement
- ✅ Modifier le code source
- ✅ Distribuer l'application
- ✅ Créer des versions dérivées

## 🙏 Remerciements

- **Open Food Facts** pour leur API gratuite et leur mission collaborative
- **Expo** pour le framework React Native simplifié
- **La communauté open-source** pour les bibliothèques utilisées
- **Tous les contributeurs** qui améliorent cette application

## 📧 Support & Contact

- 🐛 **Bug ou problème ?** [Créer une issue](https://github.com/VOTRE_USERNAME/oui_ou_non/issues)
- 💡 **Suggestion de fonctionnalité ?** [Créer une issue](https://github.com/VOTRE_USERNAME/oui_ou_non/issues)
- ❓ **Question ?** [Discussions GitHub](https://github.com/VOTRE_USERNAME/oui_ou_non/discussions)

## 📊 Statistiques

- 🎯 **42+ allergènes** détectés automatiquement
- 🌍 **5 bases de données** interrogées (OFF FR, OFF World, Beauty, UPC, GTIN)
- 📦 **Millions de produits** référencés
- 🔒 **0 donnée** envoyée à des serveurs tiers
- 💰 **100% gratuit** et sans publicité
- ⭐ **Open source** et vérifiable

---

**Fait avec ❤️ pour la communauté des personnes allergiques**

*Prenez soin de votre santé, scannez en toute sécurité !*
