import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { getRecipeDetails } from '../api/mealApi';

const RecipeModal = ({ visible, onClose, recipe, onAddToFavorites }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    if (visible && recipe) {
      setLoading(true);
      fetchDetails();
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible, recipe]);

  const fetchDetails = async () => {
    const data = await getRecipeDetails(recipe.idMeal);
    setDetails(data);
    setLoading(false);
  };

  const getIngredients = () => {
    if (!details) return [];
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = details[`strIngredient${i}`];
      const measure = details[`strMeasure${i}`];
      if (ingredient) {
        ingredients.push(`${ingredient} - ${measure}`);
      }
    }
    return ingredients;
  };

  const handleAddToFavorites = () => {
    Alert.alert(
      '❤️ Confirm Add',
      `Add "${recipe.strMeal}" to your favorites?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Yes, Add It!',
          onPress: () => {
            onAddToFavorites(recipe);
            Alert.alert('✅ Success', `${recipe.strMeal} added to favorites!`);
            onClose();
          },
        },
      ]
    );
  };

  const handleClose = () => {
    Alert.alert(
      '⚠️ Close Recipe',
      'Are you sure you want to close this recipe?',
      [
        { text: 'Keep Reading', style: 'cancel' },
        { text: 'Yes, Close It', onPress: onClose, style: 'destructive' },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={handleClose}
      transparent={false}
    >
      <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleClose}
            style={styles.closeButton}
          >
            <Text style={styles.closeButtonText}>✕ Close</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Recipe Details</Text>
          <View style={{ width: 60 }} />
        </View>

        {loading ? (
          <View style={styles.loadingContainer}>
            <Text>Loading details...</Text>
          </View>
        ) : details ? (
          <ScrollView style={styles.content}>
            <Image
              source={{ uri: recipe.strMealThumb }}
              style={styles.image}
            />

            <View style={styles.info}>
              <Text style={styles.mealName}>{recipe.strMeal}</Text>
              <Text style={styles.category}>{recipe.strCategory}</Text>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>📝 Instructions</Text>
                <Text style={styles.instructions}>
                  {details.strInstructions}
                </Text>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>🥘 Ingredients</Text>
                {getIngredients().map((ingredient, index) => (
                  <Text key={index} style={styles.ingredient}>
                    • {ingredient}
                  </Text>
                ))}
              </View>

              <TouchableOpacity
                style={styles.addButton}
                onPress={handleAddToFavorites}
              >
                <Text style={styles.addButtonText}>❤️ Add to Favorites</Text>
              </TouchableOpacity>

              <View style={{ height: 30 }} />
            </View>
          </ScrollView>
        ) : null}
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    marginTop: 32,
  },
  closeButton: {
    padding: 8,
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 250,
  },
  info: {
    padding: 16,
  },
  mealName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  instructions: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  ingredient: {
    fontSize: 13,
    color: '#555',
    marginBottom: 4,
    lineHeight: 18,
  },
  addButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default RecipeModal;
