import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { searchProductByBarcode, detectAllergens, analyzeSugars } from '../services/productAPI';
import { getAllergies, getDiabetesStatus, addToHistory } from '../services/storage';

export default function ProductResultScreen({ route, navigation }) {
  const { barcode } = route.params;
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [userAllergies, setUserAllergies] = useState([]);
  const [hasDiabetes, setHasDiabetes] = useState(false);
  const [detectedAllergens, setDetectedAllergens] = useState([]);
  const [sugarAnalysis, setSugarAnalysis] = useState(null);

  useEffect(() => {
    loadProduct();
  }, [barcode]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      
      // Charger les préférences utilisateur
      const allergies = await getAllergies();
      const diabetes = await getDiabetesStatus();
      setUserAllergies(allergies);
      setHasDiabetes(diabetes);

      // Rechercher le produit
      const result = await searchProductByBarcode(barcode);
      
      if (result.found) {
        // Ajouter la source à l'objet product
        const productWithSource = {
          ...result.product,
          source: result.source
        };
        setProduct(productWithSource);
        
        // Ajouter à l'historique
        await addToHistory(productWithSource);

        // Détecter les allergènes
        if (allergies.length > 0 && result.product.ingredients) {
          const detected = detectAllergens(result.product.ingredients, allergies);
          setDetectedAllergens(detected);
        }

        // Analyser les sucres pour diabétiques
        if (diabetes && result.product.nutrition) {
          const analysis = analyzeSugars(result.product.nutrition);
          setSugarAnalysis(analysis);
        }
      } else {
        setProduct(null);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du produit:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Recherche du produit...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorIcon}>📦</Text>
        <Text style={styles.errorTitle}>Produit non trouvé</Text>
        <Text style={styles.errorText}>
          Code-barres: {barcode}
        </Text>
        <Text style={styles.errorSubtext}>
          Ce produit n'est pas encore dans nos bases de données.
        </Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Scanner un autre produit</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isSafe = detectedAllergens.length === 0;

  return (
    <ScrollView style={styles.container}>
      {/* Alerte allergènes */}
      {userAllergies.length > 0 && (
        <View style={[styles.alertBox, isSafe ? styles.safeBox : styles.dangerBox]}>
          <Text style={styles.alertIcon}>{isSafe ? '✓' : '⚠️'}</Text>
          <Text style={styles.alertTitle}>
            {isSafe ? 'PRODUIT COMPATIBLE' : 'ATTENTION - ALLERGÈNES DÉTECTÉS'}
          </Text>
          {!isSafe && (
            <View style={styles.allergensList}>
              {detectedAllergens.map((allergen, index) => (
                <Text key={index} style={styles.allergenItem}>• {allergen}</Text>
              ))}
            </View>
          )}
        </View>
      )}

      {/* Analyse diabète */}
      {hasDiabetes && sugarAnalysis && (
        <View style={[styles.alertBox, { backgroundColor: sugarAnalysis.color + '20', borderColor: sugarAnalysis.color }]}>
          <Text style={styles.alertTitle}>{sugarAnalysis.message}</Text>
          <Text style={styles.sugarValue}>
            {product.nutrition.sugars}g de sucres pour 100g
          </Text>
        </View>
      )}

      {/* Image du produit */}
      {product.image && (
        <Image source={{ uri: product.image }} style={styles.productImage} />
      )}

      {/* Informations produit */}
      <View style={styles.infoSection}>
        <Text style={styles.productName}>{product.name}</Text>
        {product.brands && (
          <Text style={styles.productBrand}>{product.brands}</Text>
        )}
        <Text style={styles.barcode}>Code-barres: {product.barcode}</Text>
        {product.source && (
          <Text style={styles.source}>📚 Source: {product.source}</Text>
        )}
      </View>

      {/* Ingrédients */}
      {product.ingredients && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Ingrédients</Text>
          <Text style={styles.ingredientsText}>{product.ingredients}</Text>
        </View>
      )}

      {/* Valeurs nutritionnelles */}
      {product.nutrition && Object.keys(product.nutrition).length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🥗 Valeurs nutritionnelles (pour 100g)</Text>
          {product.nutrition.energy && (
            <Text style={styles.nutritionItem}>Énergie: {product.nutrition.energy} kcal</Text>
          )}
          {product.nutrition.fat !== null && (
            <Text style={styles.nutritionItem}>Matières grasses: {product.nutrition.fat}g</Text>
          )}
          {product.nutrition.carbohydrates !== null && (
            <Text style={styles.nutritionItem}>Glucides: {product.nutrition.carbohydrates}g</Text>
          )}
          {product.nutrition.sugars !== null && (
            <Text style={styles.nutritionItem}>dont sucres: {product.nutrition.sugars}g</Text>
          )}
          {product.nutrition.proteins !== null && (
            <Text style={styles.nutritionItem}>Protéines: {product.nutrition.proteins}g</Text>
          )}
          {product.nutrition.salt !== null && (
            <Text style={styles.nutritionItem}>Sel: {product.nutrition.salt}g</Text>
          )}
        </View>
      )}

      {/* Bouton retour */}
      <TouchableOpacity 
        style={[styles.button, styles.scanAgainButton]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Scanner un autre produit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#666',
  },
  errorIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  alertBox: {
    margin: 15,
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
  },
  safeBox: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  dangerBox: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },
  alertIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  allergensList: {
    marginTop: 10,
    alignSelf: 'stretch',
  },
  allergenItem: {
    fontSize: 16,
    color: '#721c24',
    fontWeight: '600',
    marginVertical: 3,
  },
  sugarValue: {
    fontSize: 16,
    color: '#333',
    marginTop: 5,
  },
  productImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    backgroundColor: '#fff',
  },
  infoSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 10,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  productBrand: {
    fontSize: 18,
    color: '#666',
    marginBottom: 8,
  },
  barcode: {
    fontSize: 14,
    color: '#999',
  },
  source: {
    fontSize: 13,
    color: '#4CAF50',
    marginTop: 8,
    fontStyle: 'italic',
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  ingredientsText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
  nutritionItem: {
    fontSize: 15,
    color: '#555',
    marginVertical: 4,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 10,
  },
  scanAgainButton: {
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
