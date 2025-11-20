# 🎉 Version 1.1.0 - Release Notes

**Date de sortie** : 20 novembre 2025

## 🆕 Nouvelles Fonctionnalités

### 📚 5 Bases de Données Produits

L'application interroge maintenant **5 bases de données différentes** au lieu de 2, réduisant drastiquement les "produits non trouvés" :

1. **Open Food Facts France** 🇫🇷
   - Base principale pour les produits français
   - 2M+ produits avec informations nutritionnelles complètes
   
2. **Open Food Facts World** 🌍
   - Base internationale
   - Produits du monde entier
   - Support multi-langues
   
3. **Open Beauty Facts** 💄
   - Nouveauté : produits cosmétiques et d'hygiène
   - Détection d'allergènes dans les cosmétiques
   - Shampooings, crèmes, savons, etc.
   
4. **UPC Item Database** 📦
   - Base internationale UPC/EAN
   - Produits généraux
   - Couverture mondiale
   
5. **Open GTIN Database** 🔍
   - Fallback final
   - Codes-barres GTIN/EAN
   - Informations de base

**Résultat** : Beaucoup moins de messages "Produit non trouvé" !

### 📍 Affichage de la Source

L'application affiche maintenant **quelle base de données** a fourni les informations du produit. Vous saurez si les données viennent de Open Food Facts, UPC ItemDB, etc.

### 🎨 Nouvelles Icônes Personnalisées

- Icône principale de l'app (1024x1024)
- Icône adaptative Android
- Écran de démarrage (splash screen)

## 🔧 Améliorations

- **Meilleure couverture internationale** : Produits importés, produits étrangers mieux référencés
- **Support cosmétiques** : Scannez vos shampoings et crèmes pour détecter les allergènes
- **Fiabilité accrue** : Si une base ne répond pas, l'app essaie automatiquement la suivante

## 📊 Impact

- **Taux de réussite** : +50% de produits trouvés (estimation)
- **Catégories supportées** : Alimentaire + Cosmétique + Hygiène
- **Couverture géographique** : France + International

## 🚀 Installation

### Télécharger l'APK

1. Téléchargez `app-debug.apk` depuis [GitHub Releases](https://github.com/VOTRE_USERNAME/oui_ou_non/releases/tag/v1.1.0)
2. Activez "Installation d'apps inconnues" sur votre Android
3. Installez l'APK
4. Profitez !

### Mise à Jour depuis v1.0.0

Si vous avez déjà la version 1.0.0 installée :

1. Téléchargez la nouvelle version
2. Installez par-dessus l'ancienne (**vos données seront conservées**)
3. Vos allergies, historique et paramètres restent intacts

## 🔐 Sécurité

- ✅ Audit npm : **0 vulnérabilités**
- ✅ Aucune nouvelle permission requise
- ✅ Toujours 100% local et RGPD compliant
- ✅ Pas de tracking, pas de publicité

## 🐛 Bugs Connus

Aucun bug connu pour le moment. Si vous en trouvez un, [créez une issue](https://github.com/VOTRE_USERNAME/oui_ou_non/issues).

## 📝 Notes Techniques

### Changements dans le code

- **services/productAPI.js** : Fonction `searchProductByBarcode()` étendue avec 5 APIs
- **screens/ProductResultScreen.js** : Ajout de l'affichage de la source
- **app.json** : Mise à jour de la version à 1.1.0
- **package.json** : Mise à jour de la version à 1.1.0

### Taille de l'APK

- **Version 1.0.0** : 147.98 MB
- **Version 1.1.0** : ~150 MB (estimation, légère augmentation due au nouveau code)

### Compatibilité

- Android 5.0+ (API 21+)
- Identique à la v1.0.0

## 🙏 Remerciements

Merci à la communauté pour les retours et suggestions !

- Open Food Facts pour leur API France et Monde
- Open Beauty Facts pour l'API cosmétiques
- UPC ItemDB pour leur base internationale
- Tous les utilisateurs qui ont signalé des produits non trouvés

## 🔜 Prochaine Version (1.2.0)

En préparation :
- Mode sombre
- Statistiques locales
- Internationalisation (EN, ES)
- Amélioration du scanner

Voir la [ROADMAP](ROADMAP.md) pour plus de détails.

---

**Changelog complet** : [CHANGELOG.md](CHANGELOG.md)

**Besoin d'aide ?** Consultez le [README](README.md) ou créez une [issue](https://github.com/VOTRE_USERNAME/oui_ou_non/issues)
