# 🔒 Politique de Sécurité

## Versions Supportées

| Version | Support         |
| ------- | --------------- |
| 1.0.x   | :white_check_mark: |

## Rapporter une Vulnérabilité

Si vous découvrez une vulnérabilité de sécurité dans cette application, merci de nous le signaler de manière responsable.

### Comment rapporter ?

1. **NE PAS** créer une issue publique
2. Envoyez un email privé ou créez une Security Advisory sur GitHub
3. Incluez une description détaillée de la vulnérabilité
4. Si possible, fournissez un PoC (Proof of Concept)

### Ce que nous faisons

- Nous accusons réception sous 48h
- Nous analysons et confirmons la vulnérabilité
- Nous développons un correctif
- Nous publions une mise à jour
- Nous créditons le découvreur (si souhaité)

## Mesures de Sécurité Implémentées

### ✅ Stockage Local Sécurisé
- Utilisation d'AsyncStorage avec chiffrement natif Android
- Aucune donnée sensible stockée en clair
- Aucune donnée transmise à des serveurs tiers

### ✅ Communications API
- HTTPS uniquement pour Open Food Facts API
- Pas de stockage de tokens ou credentials
- Requêtes anonymes (pas d'authentification)

### ✅ Permissions Android
- **CAMERA** : Uniquement pour scanner les codes-barres
- **INTERNET** : Uniquement pour interroger l'API Open Food Facts
- Aucune permission abusive

### ✅ Code Source
- Open source et auditable
- Pas de code obfusqué
- Pas de bibliothèques suspectes
- Dépendances à jour et vérifiées

## Audit de Sécurité

### Dernière vérification : 19/11/2025

```bash
npm audit
# found 0 vulnerabilities
```

### Dépendances analysées
- ✅ Toutes les dépendances npm sont à jour
- ✅ Aucune vulnérabilité connue (CVE)
- ✅ Packages maintenus activement

## Bonnes Pratiques Utilisateurs

### Lors de l'installation
- ✅ Vérifiez la source du téléchargement (GitHub uniquement)
- ✅ Comparez la signature SHA256 si fournie
- ⚠️ N'installez jamais l'APK depuis des sources non officielles

### Lors de l'utilisation
- ✅ L'app ne demande jamais d'informations personnelles
- ✅ Aucune connexion de compte requise
- ⚠️ Si l'app demande des permissions supplémentaires, c'est suspect

### Mise à jour
- ✅ Vérifiez toujours les notes de version
- ✅ Téléchargez uniquement depuis GitHub Releases
- ✅ Désinstallez l'ancienne version avant d'installer la nouvelle

## Ce que l'application NE FAIT JAMAIS

- ❌ Collecter vos données personnelles
- ❌ Envoyer vos allergies à des serveurs
- ❌ Tracker votre localisation
- ❌ Accéder à vos contacts, SMS, photos
- ❌ Afficher des publicités
- ❌ Demander des paiements
- ❌ Utiliser des analytics ou trackers

## Conformité RGPD

L'application est **100% conforme au RGPD** car :

1. **Minimisation des données** : Aucune donnée personnelle collectée
2. **Stockage local** : Toutes les données restent sur l'appareil
3. **Transparence** : Code source ouvert et auditable
4. **Consentement** : Aucune donnée transmise sans action utilisateur (scan)
5. **Droit à l'oubli** : Suppression des données via désinstallation

## Contact Sécurité

Pour toute question de sécurité :
- 📧 Créez une Security Advisory sur GitHub
- 🔐 Chiffrez vos messages sensibles avec notre clé PGP (si disponible)

## Mises à Jour de Sécurité

Les mises à jour de sécurité sont prioritaires et publiées dès que possible.

Suivez les releases GitHub pour être notifié :
https://github.com/VOTRE_USERNAME/oui_ou_non/releases
