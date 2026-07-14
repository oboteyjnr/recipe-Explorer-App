import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  PanResponder,
  Animated,
  TouchableWithoutFeedback,
  StyleSheet,
  Alert,
} from 'react-native';

const RecipeCard = ({ recipe, onPress, onLike }) => {
  const pan = useRef(new Animated.ValueXY()).current;
  const [likeAnimated] = useState(new Animated.Value(1));

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: (_, gestureState) => (
        Math.abs(gestureState.dx) > Math.abs(gestureState.dy) &&
        Math.abs(gestureState.dx) > 8
      ),
      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: (e, { dx, dy }) => {
        if (dx > 100) {
          // Swiped right - Like
          Animated.sequence([
            Animated.timing(likeAnimated, {
              toValue: 0.5,
              duration: 200,
              useNativeDriver: false,
            }),
            Animated.timing(likeAnimated, {
              toValue: 1,
              duration: 200,
              useNativeDriver: false,
            }),
          ]).start();
          Alert.alert('✅ Recipe Saved!', `${recipe.strMeal} added to favorites!`);
          onLike(recipe);
          Animated.timing(pan, {
            toValue: { x: 300, y: 0 },
            duration: 300,
            useNativeDriver: false,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 });
          });
        } else if (dx < -100) {
          // Swiped left - Dismiss
          Animated.timing(pan, {
            toValue: { x: -300, y: 0 },
            duration: 300,
            useNativeDriver: false,
          }).start(() => {
            pan.setValue({ x: 0, y: 0 });
          });
        } else {
          // Reset if swipe wasn't far enough
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
          }).start();
        }
      },
    })
  ).current;

  const animatedCardStyle = {
    transform: [{ translateX: pan.x }, { translateY: pan.y }],
  };

  const scaleStyle = {
    transform: [{ scale: likeAnimated }],
  };

  return (
    <Animated.View style={[animatedCardStyle, scaleStyle]}>
      <TouchableWithoutFeedback onPress={() => onPress(recipe)}>
        <View
          style={styles.card}
          {...panResponder.panHandlers}
        >
          <Image
            source={{ uri: recipe.strMealThumb }}
            style={styles.image}
          />
          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={2}>
              {recipe.strMeal}
            </Text>
            <Text style={styles.category}>{recipe.strCategory}</Text>
            <Text style={styles.hint}>👉 Swipe Right to Like • Tap for Details</Text>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  hint: {
    fontSize: 11,
    color: '#FF6B6B',
    fontStyle: 'italic',
  },
});

export default RecipeCard;
