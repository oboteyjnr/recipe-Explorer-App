import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import RecipeCard from '../components/RecipeCard';
import RecipeModal from '../components/RecipeModal';

const Stack = createStackNavigator();

const FavoritesListScreen = ({ favorites, onRemoveFavorite, onAddToFavorites }) => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Animation for list items
  const scaleAnim = useState(new Animated.Value(0))[0];
  const opacityAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    // Animate on mount
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

  }, []);

  const handleRecipePress = (recipe) => {
    setSelectedRecipe(recipe);
    setModalVisible(true);
  };

  const handleRemoveFavorite = (recipeId) => {
    Alert.alert(
      '⚠️ Remove Favorite?',
      'Remove this recipe from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          onPress: () => {
            onRemoveFavorite(recipeId);
            Alert.alert('✅ Removed', 'Recipe removed from favorites!');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const animatedListStyle = {
    transform: [{ scale: scaleAnim }],
    opacity: opacityAnim,
  };

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyStateContainer}>
        <Text style={styles.emptyStateIcon}>❤️</Text>
        <Text style={styles.emptyStateTitle}>No Favorites Yet</Text>
        <Text style={styles.emptyStateSubtitle}>
          Go to Home screen and swipe recipes right or tap "Add to Favorites" to save them here!
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>
          {favorites.length} recipe{favorites.length !== 1 ? 's' : ''} saved
        </Text>
      </View>

      <Animated.View style={[styles.listContainer, animatedListStyle]}>
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => (
            <View style={styles.cardWrapper}>
              <RecipeCard
                recipe={item}
                onPress={handleRecipePress}
                onLike={() => {}}
              />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => handleRemoveFavorite(item.idMeal)}
              >
                <Text style={styles.removeButtonText}>Remove from Favorites</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={styles.listContent}
          scrollEnabled
        />
      </Animated.View>

      <RecipeModal
        visible={modalVisible}
        recipe={selectedRecipe}
        onClose={() => setModalVisible(false)}
        onAddToFavorites={onAddToFavorites}
      />
    </View>
  );
};

function FavoritesScreen({ favorites, onRemoveFavorite, onAddToFavorites }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FF6B6B',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
        },
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen name="FavoritesListScreen" options={{ title: 'My Favorites' }}>
        {(props) => (
          <FavoritesListScreen
            {...props}
            favorites={favorites}
            onRemoveFavorite={onRemoveFavorite}
            onAddToFavorites={onAddToFavorites}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  headerSubtitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 30,
  },
  cardWrapper: {
    marginBottom: 16,
  },
  removeButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginTop: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF6B6B',
  },
  removeButtonText: {
    color: '#FF6B6B',
    fontWeight: '600',
    fontSize: 12,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 20,
  },
});

export default FavoritesScreen;
