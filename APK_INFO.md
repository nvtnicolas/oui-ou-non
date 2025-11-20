# 📦 Informations sur l'APK

## Détails du Build

### Version Actuelle
- **Version** : 1.0.0
- **Build** : Debug (Non signé)
- **Date** : 19 novembre 2025
- **Taille** : 147.98 MB

### Localisation
```
C:\Users\nicol\OneDrive\Documents\B3 Cyber\oui_ou_non\android\app\build\outputs\apk\debug\app-debug.apk
```

### Compatibilité
- **Android minimum** : 5.0 (API 21)
- **Android cible** : 14 (API 34)
- **Architecture** : arm64-v8a, armeabi-v7a, x86, x86_64

---

## 🔐 Signature et Sécurité

### APK Debug (Actuel)
- ⚠️ **Non signé** pour production
- ✅ Fonctionnel pour tests et distribution personnelle
- ✅ Installation via "Sources inconnues" requise

### Pour Production (Futur)
Si vous souhaitez publier sur le Play Store :

1. **Générer une clé de signature**
```powershell
cd android/app
keytool -genkey -v -keystore oui-ou-non.keystore -alias oui-ou-non -keyalg RSA -keysize 2048 -validity 10000
```

2. **Configurer Gradle**
Ajouter dans `android/app/build.gradle` :
```gradle
signingConfigs {
    release {
        storeFile file('oui-ou-non.keystore')
        storePassword 'VOTRE_PASSWORD'
        keyAlias 'oui-ou-non'
        keyPassword 'VOTRE_PASSWORD'
    }
}
buildTypes {
    release {
        signingConfig signingConfigs.release
        ...
    }
}
```

3. **Build Release**
```powershell
cd android
.\gradlew assembleRelease
```

---

## 📊 Analyse de Taille

### Composition de l'APK
- **JavaScript Bundle** : ~1.34 MB (0.9%)
- **Bibliothèques natives** : ~80 MB (54%)
- **Assets React Native** : ~50 MB (34%)
- **Resources Android** : ~15 MB (10%)
- **Autres** : ~1.64 MB (1.1%)

### Optimisations Possibles
- [ ] Activer ProGuard (réduction ~20-30%)
- [ ] Utiliser APK Splits par architecture (division par 4)
- [ ] Compresser les assets (gain ~10-15%)
- [ ] Supprimer langues non utilisées (gain ~5 MB)

**Taille cible optimisée** : ~40-50 MB

---

## 🚀 Distribution

### Option 1 : GitHub Releases (Recommandé)
✅ Gratuit et simple
✅ Contrôle total sur les versions
✅ Lien direct de téléchargement
❌ Nécessite activation "Sources inconnues"

**Lien de téléchargement** :
```
https://github.com/VOTRE_USERNAME/oui_ou_non/releases/download/v1.0.0/app-debug.apk
```

### Option 2 : F-Droid
✅ Store open-source réputé
✅ Pas de compte Google requis
✅ Vérification de sécurité
❌ Process de soumission long (~2-4 semaines)

**Pour soumettre** : https://f-droid.org/docs/Submitting_to_F-Droid/

### Option 3 : Google Play Store
✅ Store officiel Android
✅ Mises à jour automatiques
✅ Large audience
❌ Frais de 25$ (unique)
❌ Processus de review strict
❌ Compte développeur Google requis

---

## 🔍 Vérification de l'APK

### SHA256 Checksum
Pour vérifier l'intégrité de l'APK :

```powershell
# Windows PowerShell
Get-FileHash -Algorithm SHA256 "app-debug.apk"
```

**Checksum officiel v1.0.0** :
```
E35173E911B97110E6A8875C163FC0261832F2A498FA63BEE65CB8C38F613414
```

Comparez ce hash avec celui de votre fichier téléchargé pour garantir l'authenticité.

### Analyse des Permissions
```bash
# Lister les permissions de l'APK
aapt dump permissions android/app/build/outputs/apk/debug/app-debug.apk
```

**Permissions utilisées** :
- `android.permission.CAMERA` - Scanner les codes-barres
- `android.permission.INTERNET` - Accéder à l'API Open Food Facts

---

## 📱 Installation

### Sur Android
1. Télécharger l'APK depuis GitHub Releases
2. Ouvrir le fichier téléchargé
3. Autoriser "Installation d'apps inconnues" si demandé
4. Appuyer sur "Installer"
5. Ouvrir l'application

### Via ADB (Développeurs)
```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 🐛 Dépannage

### "Application non installée"
- Vérifiez l'espace disponible (>200 MB requis)
- Désinstallez l'ancienne version
- Activez "Sources inconnues" dans les paramètres

### "Analyse du package échouée"
- L'APK est peut-être corrompu
- Re-téléchargez depuis la source officielle
- Vérifiez le SHA256 checksum

### Crash au démarrage
- Vérifiez Android >= 5.0
- Effacez le cache de l'app
- Réinstallez l'application

---

## 📝 Notes de Version

### v1.0.0 (Actuelle)
- Version initiale
- Scanner fonctionnel
- 42+ allergènes
- Mode Diabète
- Historique
- Guide d'urgence

Voir [CHANGELOG.md](CHANGELOG.md) pour les détails complets.

---

## 🔄 Mises à Jour

### Process de Mise à Jour
1. Télécharger la nouvelle version depuis GitHub Releases
2. Installer par-dessus l'ancienne version (vos données seront conservées)
3. Vérifier les nouveautés dans le CHANGELOG

### Fréquence
- **Bugs critiques** : Immédiat
- **Fonctionnalités** : Mensuel (environ)
- **Optimisations** : Trimestriel

---

**Dernière mise à jour** : 19 novembre 2025
