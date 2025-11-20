import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, Modal, Alert } from 'react-native';
import { COMMON_ALLERGENS } from '../services/productAPI';
import { getAllergies, saveAllergies, getDiabetesStatus, saveDiabetesStatus } from '../services/storage';

export default function AllergiesScreen() {
  const [selectedAllergies, setSelectedAllergies] = useState([]);
  const [hasDiabetes, setHasDiabetes] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [customAllergies, setCustomAllergies] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newAllergyName, setNewAllergyName] = useState('');
  const [newAllergyKeywords, setNewAllergyKeywords] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    const allergies = await getAllergies();
    const diabetes = await getDiabetesStatus();
    
    // Séparer les allergies standards et personnalisées
    const standardIds = COMMON_ALLERGENS.map(a => a.id);
    const custom = allergies.filter(a => !standardIds.includes(a.id || a));
    const standard = allergies.filter(a => standardIds.includes(a.id || a));
    
    setSelectedAllergies(typeof standard[0] === 'string' ? standard : standard.map(a => a.id || a));
    setCustomAllergies(Array.isArray(custom) ? custom : []);
    setHasDiabetes(diabetes);
  };

  const addCustomAllergen = () => {
    if (!newAllergyName.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer un nom d\'allergie');
      return;
    }

    const keywords = newAllergyKeywords.split(',').map(k => k.trim()).filter(k => k);
    if (keywords.length === 0) {
      Alert.alert('Erreur', 'Ajoutez au moins un mot-clé (séparés par des virgules)');
      return;
    }

    const newAllergen = {
      id: 'custom_' + Date.now(),
      name: newAllergyName.trim(),
      keywords: keywords,
      category: 'Personnalisé',
      custom: true
    };

    const updatedCustom = [...customAllergies, newAllergen];
    setCustomAllergies(updatedCustom);
    
    // Ajouter automatiquement à la sélection
    const allAllergies = [...selectedAllergies, newAllergen.id];
    setSelectedAllergies(allAllergies);
    saveAllergies(allAllergies.concat(updatedCustom));

    setNewAllergyName('');
    setNewAllergyKeywords('');
    setModalVisible(false);
  };

  const deleteCustomAllergen = (allergenId) => {
    Alert.alert(
      'Supprimer',
      'Voulez-vous supprimer cette allergie personnalisée ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            const updated = customAllergies.filter(a => a.id !== allergenId);
            setCustomAllergies(updated);
            const updatedSelection = selectedAllergies.filter(id => id !== allergenId);
            setSelectedAllergies(updatedSelection);
            saveAllergies(updatedSelection.concat(updated));
          }
        }
      ]
    );
  };

  const toggleAllergen = async (allergenId) => {
    let newAllergies;
    if (selectedAllergies.includes(allergenId)) {
      newAllergies = selectedAllergies.filter(id => id !== allergenId);
    } else {
      newAllergies = [...selectedAllergies, allergenId];
    }
    setSelectedAllergies(newAllergies);
    await saveAllergies(newAllergies.concat(customAllergies));
  };

  const toggleDiabetes = async (value) => {
    setHasDiabetes(value);
    await saveDiabetesStatus(value);
  };

  const categories = ['Tous', ...new Set(COMMON_ALLERGENS.map(a => a.category))];
  
  const filteredAllergens = COMMON_ALLERGENS.filter(allergen => {
    const matchesSearch = allergen.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || allergen.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mes allergies et conditions</Text>
        <Text style={styles.subtitle}>
          Sélectionnez vos allergies pour être alerté lors du scan
        </Text>
      </View>

      {/* Diabète */}
      <View style={styles.diabetesCard}>
        <View style={styles.diabetesHeader}>
          <Text style={styles.diabetesIcon}>🩺</Text>
          <View style={styles.diabetesText}>
            <Text style={styles.diabetesTitle}>Diabète</Text>
            <Text style={styles.diabetesSubtitle}>
              Analyse de la teneur en sucres
            </Text>
          </View>
          <Switch
            value={hasDiabetes}
            onValueChange={toggleDiabetes}
            trackColor={{ false: '#ccc', true: '#4CAF50' }}
            thumbColor="#fff"
          />
        </View>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un allergène..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Compteur */}
      <View style={styles.counter}>
        <Text style={styles.counterText}>
          {selectedAllergies.length} allergie{selectedAllergies.length > 1 ? 's' : ''} sélectionnée{selectedAllergies.length > 1 ? 's' : ''}
        </Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.addButtonText}>+ Ajouter</Text>
        </TouchableOpacity>
      </View>

      {/* Filtres par catégorie */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.categoryChipText, selectedCategory === cat && styles.categoryChipTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Allergies personnalisées */}
      {customAllergies.length > 0 && (
        <View style={styles.customSection}>
          <Text style={styles.customTitle}>Mes allergies personnalisées</Text>
          {customAllergies.map((allergen) => {
            const isSelected = selectedAllergies.includes(allergen.id);
            return (
              <View key={allergen.id} style={styles.customAllergenCard}>
                <TouchableOpacity
                  style={[styles.allergenCard, isSelected && styles.allergenCardSelected]}
                  onPress={() => toggleAllergen(allergen.id)}
                >
                  <View style={styles.allergenContent}>
                    <Text style={styles.allergenName}>{allergen.name}</Text>
                    <Text style={styles.allergenKeywords}>
                      {allergen.keywords.slice(0, 3).join(', ')}...
                    </Text>
                  </View>
                  <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteCustomAllergen(allergen.id)}
                >
                  <Text style={styles.deleteButtonText}>🗑️</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      )}

      {/* Liste des allergènes */}
      <View style={styles.allergensList}>
        {filteredAllergens.map((allergen) => {
          const isSelected = selectedAllergies.includes(allergen.id);
          return (
            <TouchableOpacity
              key={allergen.id}
              style={[styles.allergenCard, isSelected && styles.allergenCardSelected]}
              onPress={() => toggleAllergen(allergen.id)}
            >
              <View style={styles.allergenContent}>
                <Text style={styles.allergenName}>{allergen.name}</Text>
                <Text style={styles.allergenKeywords}>
                  {allergen.keywords.slice(0, 3).join(', ')}...
                </Text>
              </View>
              <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                {isSelected && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Message informatif */}
      <View style={styles.infoBox}>
        <Text style={styles.infoIcon}>ℹ️</Text>
        <Text style={styles.infoText}>
          Les données sont stockées uniquement sur votre appareil. Aucune information n'est envoyée à des serveurs externes.
        </Text>
      </View>

      {/* Modal pour ajouter une allergie personnalisée */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Ajouter une allergie personnalisée</Text>
            
            <Text style={styles.label}>Nom de l'allergie</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Colorant E102, Huile de palme..."
              value={newAllergyName}
              onChangeText={setNewAllergyName}
            />

            <Text style={styles.label}>Mots-clés à détecter (séparés par des virgules)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Ex: e102, tartrazine, colorant jaune"
              value={newAllergyKeywords}
              onChangeText={setNewAllergyKeywords}
              multiline
              numberOfLines={3}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => {
                  setModalVisible(false);
                  setNewAllergyName('');
                  setNewAllergyKeywords('');
                }}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={addCustomAllergen}
              >
                <Text style={styles.saveButtonText}>Ajouter</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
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
    color: '#e8f5e9',
  },
  diabetesCard: {
    backgroundColor: '#fff',
    margin: 15,
    marginBottom: 10,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  diabetesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  diabetesIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  diabetesText: {
    flex: 1,
  },
  diabetesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  diabetesSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    elevation: 1,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  counter: {
    marginHorizontal: 15,
    marginBottom: 10,
  },
  counterText: {
    fontSize: 15,
    color: '#666',
    fontWeight: '600',
  },
  allergensList: {
    marginHorizontal: 15,
  },
  allergenCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  allergenCardSelected: {
    borderColor: '#4CAF50',
    backgroundColor: '#f1f8f4',
  },
  allergenContent: {
    flex: 1,
  },
  allergenName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  allergenKeywords: {
    fontSize: 13,
    color: '#888',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#e3f2fd',
    margin: 15,
    marginTop: 10,
    marginBottom: 30,
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#1976D2',
    lineHeight: 20,
  },
  categoryScroll: {
    maxHeight: 50,
    marginHorizontal: 15,
    marginBottom: 10,
  },
  categoryChip: {
    backgroundColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: '#4CAF50',
  },
  categoryChipText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryChipTextActive: {
    color: '#fff',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  customSection: {
    marginHorizontal: 15,
    marginBottom: 15,
  },
  customTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  customAllergenCard: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: '#ff5252',
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginLeft: 10,
  },
  deleteButtonText: {
    fontSize: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#e0e0e0',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
