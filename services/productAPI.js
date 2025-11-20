import axios from 'axios';

// Liste complète des allergènes courants
export const COMMON_ALLERGENS = [
  // Allergènes majeurs (liste EU)
  { id: 'gluten', name: 'Gluten', keywords: ['gluten', 'blé', 'seigle', 'orge', 'avoine', 'épeautre', 'kamut', 'wheat', 'barley', 'rye', 'oat', 'spelt'], category: 'Céréales' },
  { id: 'crustaces', name: 'Crustacés', keywords: ['crustacé', 'crabe', 'homard', 'crevette', 'langoustine', 'écrevisse', 'crustacean', 'shrimp', 'lobster', 'crab', 'prawn'], category: 'Fruits de mer' },
  { id: 'oeufs', name: 'Œufs', keywords: ['œuf', 'oeuf', 'egg', 'albumine', 'ovalbumine', 'lysozyme', 'ovomucine'], category: 'Protéines animales' },
  { id: 'poissons', name: 'Poissons', keywords: ['poisson', 'fish', 'anchois', 'thon', 'saumon', 'cabillaud', 'sardine', 'maquereau', 'colin'], category: 'Fruits de mer' },
  { id: 'arachides', name: 'Arachides', keywords: ['arachide', 'cacahuète', 'cacahuete', 'peanut', 'groundnut'], category: 'Légumineuses' },
  { id: 'soja', name: 'Soja', keywords: ['soja', 'soy', 'soya', 'tofu', 'edamame', 'miso', 'tempeh', 'lécithine de soja'], category: 'Légumineuses' },
  { id: 'lait', name: 'Lait', keywords: ['lait', 'lactose', 'milk', 'dairy', 'caséine', 'lactosérum', 'whey', 'beurre', 'crème', 'fromage', 'yaourt', 'yogurt'], category: 'Produits laitiers' },
  { id: 'fruits_coques', name: 'Fruits à coque', keywords: ['amande', 'noisette', 'noix', 'cajou', 'pistache', 'macadamia', 'pécan', 'noix de cajou', 'nut', 'almond', 'hazelnut', 'walnut', 'cashew'], category: 'Fruits à coque' },
  { id: 'celeri', name: 'Céleri', keywords: ['céleri', 'celeri', 'celery', 'céléri-rave'], category: 'Légumes' },
  { id: 'moutarde', name: 'Moutarde', keywords: ['moutarde', 'mustard'], category: 'Condiments' },
  { id: 'sesame', name: 'Sésame', keywords: ['sésame', 'sesame', 'tahini', 'tahin', 'graines de sésame'], category: 'Graines' },
  { id: 'sulfites', name: 'Sulfites', keywords: ['sulfite', 'e220', 'e221', 'e222', 'e223', 'e224', 'e225', 'e226', 'e227', 'e228', 'anhydride sulfureux', 'dioxyde de soufre'], category: 'Additifs' },
  { id: 'lupin', name: 'Lupin', keywords: ['lupin', 'lupine', 'farine de lupin'], category: 'Légumineuses' },
  { id: 'mollusques', name: 'Mollusques', keywords: ['mollusque', 'moule', 'huître', 'calamar', 'poulpe', 'escargot', 'seiche', 'mollusk', 'oyster', 'mussel', 'squid', 'octopus'], category: 'Fruits de mer' },
  
  // Autres allergènes fréquents
  { id: 'mais', name: 'Maïs', keywords: ['maïs', 'mais', 'corn', 'amidon de maïs', 'fécule de maïs', 'sirop de maïs'], category: 'Céréales' },
  { id: 'riz', name: 'Riz', keywords: ['riz', 'rice'], category: 'Céréales' },
  { id: 'kiwi', name: 'Kiwi', keywords: ['kiwi'], category: 'Fruits' },
  { id: 'banane', name: 'Banane', keywords: ['banane', 'banana'], category: 'Fruits' },
  { id: 'avocat', name: 'Avocat', keywords: ['avocat', 'avocado'], category: 'Fruits' },
  { id: 'latex', name: 'Latex', keywords: ['latex', 'caoutchouc'], category: 'Autres' },
  { id: 'tomate', name: 'Tomate', keywords: ['tomate', 'tomato'], category: 'Légumes' },
  { id: 'fraise', name: 'Fraise', keywords: ['fraise', 'strawberry'], category: 'Fruits' },
  { id: 'agrumes', name: 'Agrumes', keywords: ['citron', 'orange', 'pamplemousse', 'mandarine', 'lime', 'clémentine', 'lemon', 'grapefruit'], category: 'Fruits' },
  { id: 'pomme', name: 'Pomme', keywords: ['pomme', 'apple'], category: 'Fruits' },
  { id: 'peche', name: 'Pêche', keywords: ['pêche', 'peche', 'peach', 'nectarine', 'brugnon'], category: 'Fruits' },
  
  // Conservateurs et additifs
  { id: 'benzoates', name: 'Benzoates (E210-E219)', keywords: ['e210', 'e211', 'e212', 'e213', 'e214', 'e215', 'e216', 'e217', 'e218', 'e219', 'benzoate'], category: 'Additifs' },
  { id: 'nitrites', name: 'Nitrites (E249-E252)', keywords: ['e249', 'e250', 'e251', 'e252', 'nitrite', 'nitrate'], category: 'Additifs' },
  { id: 'glutamate', name: 'Glutamate (E620-E625)', keywords: ['e620', 'e621', 'e622', 'e623', 'e624', 'e625', 'glutamate', 'msg', 'glutamate de sodium'], category: 'Additifs' },
  { id: 'aspartame', name: 'Aspartame (E951)', keywords: ['e951', 'aspartame'], category: 'Additifs' },
  { id: 'tartrazine', name: 'Tartrazine (E102)', keywords: ['e102', 'tartrazine'], category: 'Additifs' },
  { id: 'carmin', name: 'Carmin (E120)', keywords: ['e120', 'carmin', 'cochenille'], category: 'Additifs' },
  { id: 'annatto', name: 'Rocou/Annatto (E160b)', keywords: ['e160b', 'rocou', 'annatto'], category: 'Additifs' },
  
  // Intolérances courantes
  { id: 'fructose', name: 'Fructose', keywords: ['fructose', 'sirop de fructose', 'sirop de glucose-fructose'], category: 'Sucres' },
  { id: 'sorbitol', name: 'Sorbitol (E420)', keywords: ['e420', 'sorbitol'], category: 'Additifs' },
  { id: 'histamine', name: 'Histamine', keywords: ['histamine', 'aliment fermenté', 'vin', 'bière', 'fromage affiné', 'choucroute'], category: 'Autres' },
  
  // Viandes et protéines
  { id: 'boeuf', name: 'Bœuf', keywords: ['bœuf', 'boeuf', 'beef', 'veau', 'veal'], category: 'Viandes' },
  { id: 'porc', name: 'Porc', keywords: ['porc', 'pork', 'jambon', 'bacon', 'lard'], category: 'Viandes' },
  { id: 'poulet', name: 'Poulet', keywords: ['poulet', 'chicken', 'volaille', 'poultry'], category: 'Viandes' },
  { id: 'agneau', name: 'Agneau', keywords: ['agneau', 'lamb', 'mouton'], category: 'Viandes' },
];

// Recherche dans plusieurs bases de données (5 sources différentes)
export const searchProductByBarcode = async (barcode) => {
  const results = {
    found: false,
    product: null,
    source: null,
    allergens: [],
    ingredients: '',
  };

  try {
    // 1. Open Food Facts - France (Base principale, 2M+ produits)
    const offFrResponse = await axios.get(
      `https://fr.openfoodfacts.org/api/v2/product/${barcode}.json`,
      { timeout: 5000 }
    );

    if (offFrResponse.data.status === 1) {
      const product = offFrResponse.data.product;
      results.found = true;
      results.source = 'Open Food Facts FR';
      results.product = {
        name: product.product_name || product.product_name_fr || 'Produit inconnu',
        brands: product.brands || '',
        image: product.image_url || product.image_front_url || null,
        ingredients: product.ingredients_text_fr || product.ingredients_text || '',
        allergens: product.allergens_tags || [],
        traces: product.traces_tags || [],
        nutrition: {
          energy: product.nutriments?.['energy-kcal_100g'] || null,
          fat: product.nutriments?.fat_100g || null,
          sugars: product.nutriments?.sugars_100g || null,
          salt: product.nutriments?.salt_100g || null,
          proteins: product.nutriments?.proteins_100g || null,
          carbohydrates: product.nutriments?.carbohydrates_100g || null,
        },
        barcode: barcode,
      };
      results.ingredients = results.product.ingredients;
      results.allergens = [...new Set([...product.allergens_tags || [], ...product.traces_tags || []])];
      return results;
    }
  } catch (error) {
    console.log('Open Food Facts FR non trouvé, essai suivant...');
  }

  try {
    // 2. Open Food Facts - Monde (Base internationale)
    const offWorldResponse = await axios.get(
      `https://world.openfoodfacts.org/api/v2/product/${barcode}.json`,
      { timeout: 5000 }
    );

    if (offWorldResponse.data.status === 1) {
      const product = offWorldResponse.data.product;
      results.found = true;
      results.source = 'Open Food Facts World';
      results.product = {
        name: product.product_name || product.product_name_en || product.product_name_fr || 'Produit inconnu',
        brands: product.brands || '',
        image: product.image_url || product.image_front_url || null,
        ingredients: product.ingredients_text_fr || product.ingredients_text_en || product.ingredients_text || '',
        allergens: product.allergens_tags || [],
        traces: product.traces_tags || [],
        nutrition: {
          energy: product.nutriments?.['energy-kcal_100g'] || null,
          fat: product.nutriments?.fat_100g || null,
          sugars: product.nutriments?.sugars_100g || null,
          salt: product.nutriments?.salt_100g || null,
          proteins: product.nutriments?.proteins_100g || null,
          carbohydrates: product.nutriments?.carbohydrates_100g || null,
        },
        barcode: barcode,
      };
      results.ingredients = results.product.ingredients;
      results.allergens = [...new Set([...product.allergens_tags || [], ...product.traces_tags || []])];
      return results;
    }
  } catch (error) {
    console.log('Open Food Facts World non trouvé, essai suivant...');
  }

  try {
    // 3. Open Beauty Facts (Cosmétiques et hygiène)
    const obfResponse = await axios.get(
      `https://world.openbeautyfacts.org/api/v2/product/${barcode}.json`,
      { timeout: 5000 }
    );

    if (obfResponse.data.status === 1) {
      const product = obfResponse.data.product;
      results.found = true;
      results.source = 'Open Beauty Facts';
      results.product = {
        name: product.product_name || product.product_name_fr || 'Produit cosmétique',
        brands: product.brands || '',
        image: product.image_url || product.image_front_url || null,
        ingredients: product.ingredients_text_fr || product.ingredients_text || '',
        allergens: product.allergens_tags || [],
        traces: [],
        nutrition: {},
        barcode: barcode,
      };
      results.ingredients = results.product.ingredients;
      results.allergens = product.allergens_tags || [];
      return results;
    }
  } catch (error) {
    console.log('Open Beauty Facts non trouvé, essai suivant...');
  }

  try {
    // 4. UPCItemDB (Base de données UPC/EAN internationale)
    const upcResponse = await axios.get(
      `https://api.upcitemdb.com/prod/trial/lookup?upc=${barcode}`,
      { 
        timeout: 5000,
        headers: {
          'Accept': 'application/json'
        }
      }
    );

    if (upcResponse.data && upcResponse.data.items && upcResponse.data.items.length > 0) {
      const item = upcResponse.data.items[0];
      results.found = true;
      results.source = 'UPC Item Database';
      results.product = {
        name: item.title || item.brand || 'Produit',
        brands: item.brand || '',
        image: item.images && item.images.length > 0 ? item.images[0] : null,
        ingredients: item.description || '',
        allergens: [],
        traces: [],
        nutrition: {},
        barcode: barcode,
      };
      results.ingredients = item.description || '';
      return results;
    }
  } catch (error) {
    console.log('UPC Item Database non trouvé, essai suivant...');
  }

  try {
    // 5. Open EAN Database (fallback final)
    const eanResponse = await axios.get(
      `https://opengtindb.org/?ean=${barcode}&cmd=ean&queryid=400000000`,
      { timeout: 5000 }
    );

    if (eanResponse.data && eanResponse.data.name) {
      results.found = true;
      results.source = 'Open GTIN Database';
      results.product = {
        name: eanResponse.data.name,
        brands: eanResponse.data.vendor || '',
        image: null,
        ingredients: '',
        allergens: [],
        traces: [],
        nutrition: {},
        barcode: barcode,
      };
      return results;
    }
  } catch (error) {
    console.log('Open GTIN Database non trouvé...');
  }

  // Produit non trouvé dans aucune des 5 bases de données
  return results;
};

// Détection d'allergènes dans les ingrédients
export const detectAllergens = (ingredients, userAllergies) => {
  const detectedAllergens = [];
  const ingredientsLower = ingredients.toLowerCase();

  userAllergies.forEach(allergyId => {
    const allergen = COMMON_ALLERGENS.find(a => a.id === allergyId);
    if (allergen) {
      const found = allergen.keywords.some(keyword => 
        ingredientsLower.includes(keyword.toLowerCase())
      );
      if (found) {
        detectedAllergens.push(allergen.name);
      }
    }
  });

  return detectedAllergens;
};

// Analyse pour diabétiques
export const analyzeSugars = (nutrition) => {
  if (!nutrition || !nutrition.sugars) return null;
  
  const sugars = nutrition.sugars;
  
  if (sugars > 15) {
    return {
      level: 'high',
      message: '⚠️ Teneur en sucres ÉLEVÉE',
      color: '#dc3545',
    };
  } else if (sugars > 5) {
    return {
      level: 'medium',
      message: '⚡ Teneur en sucres MODÉRÉE',
      color: '#fd7e14',
    };
  } else {
    return {
      level: 'low',
      message: '✓ Teneur en sucres FAIBLE',
      color: '#28a745',
    };
  }
};
