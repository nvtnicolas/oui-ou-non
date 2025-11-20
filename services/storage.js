import AsyncStorage from '@react-native-async-storage/async-storage';

// Clés de stockage
const KEYS = {
  ALLERGIES: '@allergies',
  SCAN_HISTORY: '@scan_history',
  DIABETES: '@diabetes',
};

// Gestion des allergies
export const saveAllergies = async (allergies) => {
  try {
    await AsyncStorage.setItem(KEYS.ALLERGIES, JSON.stringify(allergies));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des allergies:', error);
  }
};

export const getAllergies = async () => {
  try {
    const allergies = await AsyncStorage.getItem(KEYS.ALLERGIES);
    return allergies ? JSON.parse(allergies) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération des allergies:', error);
    return [];
  }
};

// Gestion de l'historique
export const addToHistory = async (product) => {
  try {
    const history = await getHistory();
    const newHistory = [
      {
        ...product,
        scannedAt: new Date().toISOString(),
      },
      ...history.filter(item => item.barcode !== product.barcode),
    ].slice(0, 50); // Limite à 50 produits
    
    await AsyncStorage.setItem(KEYS.SCAN_HISTORY, JSON.stringify(newHistory));
  } catch (error) {
    console.error('Erreur lors de l\'ajout à l\'historique:', error);
  }
};

export const getHistory = async () => {
  try {
    const history = await AsyncStorage.getItem(KEYS.SCAN_HISTORY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'historique:', error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(KEYS.SCAN_HISTORY);
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'historique:', error);
  }
};

// Gestion du diabète
export const saveDiabetesStatus = async (hasDiabetes) => {
  try {
    await AsyncStorage.setItem(KEYS.DIABETES, JSON.stringify(hasDiabetes));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde du statut diabète:', error);
  }
};

export const getDiabetesStatus = async () => {
  try {
    const status = await AsyncStorage.getItem(KEYS.DIABETES);
    return status ? JSON.parse(status) : false;
  } catch (error) {
    console.error('Erreur lors de la récupération du statut diabète:', error);
    return false;
  }
};
