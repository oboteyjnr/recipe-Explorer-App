import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { fetchRecipes } from '../api/mealApi';
import RecipeCard from '../components/RecipeCard';
import RecipeModal from '../components/RecipeModal';

const HomeScreen = ({ onAddToFavorites }) => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Animations
  const fadeAnim = useState(new Animated.Value(0))[0];
  const progressWidth = useState(new Animated.Value(0))[0];

  // Progress bar animation for loading
  const animateProgressBar = () => {
    progressWidth.setValue(0);
    Animated.timing(progressWidth, {
      toValue: 90,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  };

  // Animate recipe list fade-in
  const animateRecipesFadeIn = () => {
    fadeAnim.setValue(0);
    Animated.sequence([
      Animated.delay(300),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLoadRecipes = async () => {
    if (loading) return;

    setLoading(true);
    animateProgressBar();

    const data = await fetchRecipes('a');

    // Keep a short delay so users can see progress feedback.
    setTimeout(() => {
      setRecipes(data);
      setLoading(false);
      animateRecipesFadeIn();

      if (data.length === 0) {
        Alert.alert(
          '❌ No Results',
          'No recipes found for letter "a". Please try again later.'
        );
      }
    }, 600);
  };

  const handleRecipePress = (recipe) => {
    setSelectedRecipe(recipe);
    setModalVisible(true);
  };

  const handleAddToFavorites = (recipe) => {
    if (onAddToFavorites) {
      onAddToFavorites(recipe);
    }
  };

  const progressBarWidth = progressWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={handleLoadRecipes}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? '⏳ Loading...' : '🍽️ Load Recipes'}
        </Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.progressContainer}>
          <Animated.View
            style={[
              styles.progressBar,
              { width: progressBarWidth },
            ]}
          />
        </View>
      )}

      {recipes.length > 0 && (
        <View style={styles.countContainer}>
          <Text style={styles.countText}>
            Found {recipes.length} recipes ✨
          </Text>
        </View>
      )}

      <Animated.View
        style={[styles.listContainer, { opacity: fadeAnim }]}
      >
        <FlatList
          data={recipes}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <RecipeCard
              recipe={item}
              onPress={handleRecipePress}
              onLike={handleAddToFavorites}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {loading ? '⏳ Fetching recipes...' : '👇 Tap "Load Recipes" to get started'}
              </Text>
            </View>
          }
          scrollEnabled={!loading}
          contentContainerStyle={styles.listContent}
        />
      </Animated.View>

      <RecipeModal
        visible={modalVisible}
        recipe={selectedRecipe}
        onClose={() => setModalVisible(false)}
        onAddToFavorites={handleAddToFavorites}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 16,
  },
  button: {
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor: '#FF6B6B',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  countContainer: {
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  countText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default HomeScreen;
