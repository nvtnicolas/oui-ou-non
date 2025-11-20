import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';

export default function GuideScreen() {
  const openEmergency = () => {
    Linking.openURL('tel:15'); // SAMU en France
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Guide d'urgence</Text>
        <Text style={styles.subtitle}>Que faire en cas de réaction ?</Text>
      </View>

      {/* Urgence */}
      <TouchableOpacity style={styles.emergencyCard} onPress={openEmergency}>
        <Text style={styles.emergencyIcon}>🚨</Text>
        <View style={styles.emergencyContent}>
          <Text style={styles.emergencyTitle}>URGENCE</Text>
          <Text style={styles.emergencyText}>Appeler le 15 (SAMU)</Text>
        </View>
        <Text style={styles.phoneIcon}>📞</Text>
      </TouchableOpacity>

      {/* Réaction allergique */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⚠️ Réaction allergique</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Symptômes LÉGERS</Text>
          <Text style={styles.symptom}>• Démangeaisons, picotements de la bouche</Text>
          <Text style={styles.symptom}>• Urticaire ou éruption cutanée</Text>
          <Text style={styles.symptom}>• Nausées légères</Text>
          
          <View style={styles.actionBox}>
            <Text style={styles.actionTitle}>Actions :</Text>
            <Text style={styles.action}>1. Arrêter de manger le produit</Text>
            <Text style={styles.action}>2. Prendre un antihistaminique si prescrit</Text>
            <Text style={styles.action}>3. Surveiller l'évolution des symptômes</Text>
            <Text style={styles.action}>4. Consulter un médecin si aggravation</Text>
          </View>
        </View>

        <View style={[styles.card, styles.dangerCard]}>
          <Text style={[styles.cardTitle, styles.dangerTitle]}>Symptômes GRAVES (Anaphylaxie)</Text>
          <Text style={styles.symptom}>• Difficulté à respirer ou à avaler</Text>
          <Text style={styles.symptom}>• Gonflement du visage, de la langue</Text>
          <Text style={styles.symptom}>• Étourdissements, malaise</Text>
          <Text style={styles.symptom}>• Chute de tension, pouls rapide</Text>
          <Text style={styles.symptom}>• Perte de conscience</Text>
          
          <View style={[styles.actionBox, styles.dangerActionBox]}>
            <Text style={styles.actionTitle}>⚠️ URGENCE VITALE :</Text>
            <Text style={styles.action}>1. 🚨 APPELER LE 15 IMMÉDIATEMENT</Text>
            <Text style={styles.action}>2. 💉 Utiliser le stylo d'adrénaline (EpiPen) si prescrit</Text>
            <Text style={styles.action}>3. Allonger la personne, jambes surélevées</Text>
            <Text style={styles.action}>4. Ne rien donner à boire ou manger</Text>
            <Text style={styles.action}>5. Rester avec la personne jusqu'aux secours</Text>
          </View>
        </View>
      </View>

      {/* Diabète */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🩺 Crise diabétique</Text>
        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>HYPOGLYCÉMIE (Taux de sucre trop bas)</Text>
          <Text style={styles.symptom}>• Tremblements, sueurs</Text>
          <Text style={styles.symptom}>• Faim intense, pâleur</Text>
          <Text style={styles.symptom}>• Confusion, irritabilité</Text>
          <Text style={styles.symptom}>• Vertiges, faiblesse</Text>
          
          <View style={styles.actionBox}>
            <Text style={styles.actionTitle}>Actions :</Text>
            <Text style={styles.action}>1. Mesurer la glycémie si possible</Text>
            <Text style={styles.action}>2. Consommer 15g de sucre rapide :</Text>
            <Text style={styles.actionIndent}>   - 3 morceaux de sucre</Text>
            <Text style={styles.actionIndent}>   - 1 verre de jus de fruit</Text>
            <Text style={styles.actionIndent}>   - 1 cuillère de miel</Text>
            <Text style={styles.action}>3. Attendre 15 min et re-mesurer</Text>
            <Text style={styles.action}>4. Si toujours bas : répéter l'apport en sucre</Text>
            <Text style={styles.action}>5. Appeler le 15 si perte de conscience</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>HYPERGLYCÉMIE (Taux de sucre trop élevé)</Text>
          <Text style={styles.symptom}>• Soif intense</Text>
          <Text style={styles.symptom}>• Urines fréquentes</Text>
          <Text style={styles.symptom}>• Fatigue importante</Text>
          <Text style={styles.symptom}>• Vision floue</Text>
          
          <View style={styles.actionBox}>
            <Text style={styles.actionTitle}>Actions :</Text>
            <Text style={styles.action}>1. Mesurer la glycémie</Text>
            <Text style={styles.action}>2. Boire de l'eau (non sucrée)</Text>
            <Text style={styles.action}>3. Suivre le plan de traitement habituel</Text>
            <Text style={styles.action}>4. Contacter le médecin si > 250 mg/dL</Text>
            <Text style={styles.action}>5. Appeler le 15 si nausées/vomissements intenses</Text>
          </View>
        </View>
      </View>

      {/* Numéros d'urgence */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📞 Numéros d'urgence</Text>
        <TouchableOpacity style={styles.phoneCard} onPress={() => Linking.openURL('tel:15')}>
          <Text style={styles.phoneNumber}>15</Text>
          <Text style={styles.phoneLabel}>SAMU (Urgences médicales)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.phoneCard} onPress={() => Linking.openURL('tel:112')}>
          <Text style={styles.phoneNumber}>112</Text>
          <Text style={styles.phoneLabel}>Urgences (numéro européen)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.phoneCard} onPress={() => Linking.openURL('tel:18')}>
          <Text style={styles.phoneNumber}>18</Text>
          <Text style={styles.phoneLabel}>Pompiers</Text>
        </TouchableOpacity>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerIcon}>⚕️</Text>
        <Text style={styles.disclaimerText}>
          Ce guide est informatif et ne remplace pas un avis médical professionnel. 
          En cas de doute, consultez toujours un médecin ou appelez les urgences.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#dc3545',
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#ffebee',
  },
  emergencyCard: {
    flexDirection: 'row',
    backgroundColor: '#dc3545',
    margin: 15,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3,
  },
  emergencyIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  emergencyContent: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  emergencyText: {
    fontSize: 16,
    color: '#ffebee',
    marginTop: 4,
  },
  phoneIcon: {
    fontSize: 30,
  },
  section: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 15,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
  },
  dangerCard: {
    borderWidth: 2,
    borderColor: '#dc3545',
    backgroundColor: '#fff5f5',
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  dangerTitle: {
    color: '#dc3545',
  },
  symptom: {
    fontSize: 15,
    color: '#555',
    marginVertical: 3,
    lineHeight: 22,
  },
  actionBox: {
    backgroundColor: '#f8f9fa',
    marginTop: 15,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  dangerActionBox: {
    backgroundColor: '#fff5f5',
    borderLeftColor: '#dc3545',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  action: {
    fontSize: 15,
    color: '#444',
    marginVertical: 3,
    lineHeight: 22,
  },
  actionIndent: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
    marginLeft: 10,
  },
  phoneCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  phoneNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#dc3545',
    marginRight: 20,
    width: 80,
  },
  phoneLabel: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  disclaimer: {
    flexDirection: 'row',
    backgroundColor: '#fff3cd',
    margin: 15,
    marginTop: 10,
    marginBottom: 30,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  disclaimerIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 13,
    color: '#856404',
    lineHeight: 20,
  },
});
