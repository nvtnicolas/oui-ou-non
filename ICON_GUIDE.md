# 🎨 Guide de Création des Icônes

## Icônes nécessaires

Pour une application Android professionnelle, vous aurez besoin de :

1. **icon.png** - 1024x1024px (icône principale)
2. **adaptive-icon.png** - 1024x1024px (icône adaptative Android)
3. **splash.png** - 1284x2778px (écran de démarrage)

## Option 1 : Utiliser un générateur en ligne (Recommandé)

### Étapes :

1. **Créez votre icône** sur l'un de ces sites gratuits :
   - https://www.canva.com/ (gratuit, facile)
   - https://www.figma.com/ (professionnel)
   - https://icon.kitchen/ (spécialisé icônes app)

2. **Design suggéré pour "Oui ou Non"** :
   - Fond vert (#4CAF50)
   - Symbole : 
     * Une croix verte ✅ + croix rouge ❌
     * OU un scanner de code-barres
     * OU un cœur avec un bouclier médical 🏥
   - Police : Bold, moderne, lisible
   - Texte : "OuN" ou symbole uniquement

3. **Dimensions à télécharger** :
   - 1024x1024px pour icon.png
   - 1024x1024px pour adaptive-icon.png
   - 1284x2778px pour splash.png

4. **Placer les fichiers** :
   ```
   oui_ou_non/
   └── assets/
       ├── icon.png           (1024x1024)
       ├── adaptive-icon.png  (1024x1024)
       └── splash.png         (1284x2778)
   ```

## Option 2 : Utiliser un template simple (Rapide)

Si vous voulez une icône simple rapidement :

1. Ouvrez Paint / Photoshop / GIMP
2. Créez une image 1024x1024px
3. Fond vert #4CAF50
4. Ajoutez un grand texte blanc "✓✗" ou "OuN"
5. Exportez en PNG

## Option 3 : Utiliser Expo Icon Generator

```bash
# Installer l'outil
npm install -g sharp-cli

# Générer toutes les tailles d'icônes automatiquement
npx expo-optimize
```

## Après avoir ajouté les icônes

1. **Vérifiez que les fichiers existent** :
   ```bash
   ls assets/
   # Doit afficher : icon.png, adaptive-icon.png, splash.png
   ```

2. **Regénérez le projet Android** :
   ```bash
   npx expo prebuild --clean
   ```

3. **Recompilez l'APK** :
   ```bash
   npx react-native bundle --platform android --dev false --entry-file index.js --bundle-output android/app/src/main/assets/index.android.bundle --assets-dest android/app/src/main/res
   
   cd android
   ./gradlew assembleDebug
   ```

## Design Recommendations

### Couleurs suggérées
- **Primaire** : #4CAF50 (Vert médical)
- **Secondaire** : #FF5252 (Rouge alerte)
- **Texte** : #FFFFFF (Blanc)

### Symboles suggérés
- ✅ Checkmark (validation)
- ❌ Cross (alerte)
- 🏥 Croix médicale
- 📷 Scanner
- 🛡️ Bouclier (protection)
- 🍎 Pomme (alimentation saine)

### Règles de design
- ✅ Simple et reconnaissable
- ✅ Visible à petite taille (48x48px)
- ✅ Contraste élevé
- ✅ Pas trop de détails
- ❌ Éviter le texte trop petit
- ❌ Éviter les dégradés complexes

## Exemple de prompt pour IA (DALL-E, Midjourney)

"Create a simple mobile app icon, 1024x1024px, green background #4CAF50, white medical cross symbol combined with a checkmark, flat design, minimalist, professional, health app aesthetic"

## Ressources gratuites

- **Icônes gratuites** : https://www.flaticon.com/
- **Générateur d'icônes** : https://icon.kitchen/
- **Canva templates** : https://www.canva.com/templates/
- **Figma community** : https://www.figma.com/community/

## Vérification finale

Une fois les icônes en place, vérifiez :
- [ ] Les 3 fichiers existent dans assets/
- [ ] app.json référence correctement les icônes
- [ ] L'APK recompilée affiche la nouvelle icône
- [ ] L'écran de démarrage s'affiche correctement
