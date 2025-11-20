# 📋 Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [1.1.0] - 2025-11-20

### ✨ Ajouté
- **5 bases de données produits** au lieu de 2 pour réduire les produits inconnus
  - Open Food Facts France (base principale française)
  - Open Food Facts World (base internationale)
  - Open Beauty Facts (cosmétiques et hygiène)
  - UPC Item Database (produits généraux internationaux)
  - Open GTIN Database (fallback final)
- **Affichage de la source** : L'app indique maintenant quelle base de données a fourni les informations
- **Nouvelles icônes personnalisées** : icon.png, adaptive-icon.png, splash.png

### 🔧 Amélioré
- Réduction significative des "produits non trouvés"
- Meilleure couverture internationale des produits
- Support des produits cosmétiques et d'hygiène

---

## [1.0.0] - 2025-11-19

### 🎉 Version Initiale

#### ✨ Ajouté
- **Scanner de codes-barres** utilisant expo-camera
  - Support EAN-13, EAN-8, UPC-A, Code-128, QR
  - Intégration API Open Food Facts (2M+ produits)
  - Fallback sur Open GTIN Database
  
- **Gestion des allergies** (42+ allergènes)
  - 14 allergènes majeurs de l'UE
  - Additifs alimentaires (E102-E625)
  - Aliments courants (kiwi, sésame, moutarde, etc.)
  - Ajout d'allergies personnalisées
  - Système de catégories (10 catégories)
  - Filtrage par catégorie
  
- **Détection intelligente**
  - Analyse des ingrédients par mots-clés
  - Alertes visuelles (rouge/vert)
  - Liste des allergènes détectés
  
- **Mode Diabète**
  - Analyse du taux de sucre
  - Alerte si > 5g/100g
  
- **Historique des scans**
  - Stockage des 50 derniers scans
  - Date et heure de chaque scan
  - Accès rapide aux produits précédents
  
- **Guide d'urgence**
  - Symptômes de choc anaphylactique
  - Boutons d'appel directs (15, 112, 18)
  - Gestes de premiers secours
  
- **Stockage 100% local**
  - AsyncStorage pour toutes les données
  - Aucune donnée envoyée à des serveurs
  - Conformité RGPD totale

#### 🔒 Sécurité
- Audit de sécurité : 0 vulnérabilités
- Permissions minimales (CAMERA, INTERNET)
- Code source ouvert et auditable
- Pas de tracking ni analytics

#### 📱 Build
- APK standalone (147.98 MB)
- Fonctionne sans Expo Go
- Pas de serveur de développement requis
- Compatible Android 5.0+

#### 📚 Documentation
- README complet avec section RGPD
- Guide de publication GitHub (PUBLISH.md)
- Guide de création d'icônes (ICON_GUIDE.md)
- Licence MIT
- Politique de sécurité (SECURITY.md)
- Guide de contribution (CONTRIBUTING.md)
- Templates d'issues GitHub

---

## [Non publié]

### 🚀 Fonctionnalités Futures Possibles
- Internationalisation (i18n) - anglais, espagnol
- Export/import des allergies
- Mode sombre
- Widget Android
- Reconnaissance d'image pour identifier les produits
- Base de données locale pour scan offline
- Statistiques de consommation

### 💡 Améliorations Envisagées
- Optimisation de la taille de l'APK
- Amélioration de la vitesse de scan
- Plus d'additifs alimentaires
- Suggestions d'alternatives sans allergènes

---

## Format des Versions

### Types de changements
- `Ajouté` : Nouvelles fonctionnalités
- `Modifié` : Changements dans les fonctionnalités existantes
- `Déprécié` : Fonctionnalités qui seront retirées
- `Retiré` : Fonctionnalités retirées
- `Corrigé` : Corrections de bugs
- `Sécurité` : Vulnérabilités corrigées

### Versioning
- **MAJOR** (X.0.0) : Changements incompatibles
- **MINOR** (0.X.0) : Nouvelles fonctionnalités compatibles
- **PATCH** (0.0.X) : Corrections de bugs

---

[1.1.0]: https://github.com/VOTRE_USERNAME/oui_ou_non/releases/tag/v1.1.0
[1.0.0]: https://github.com/VOTRE_USERNAME/oui_ou_non/releases/tag/v1.0.0
