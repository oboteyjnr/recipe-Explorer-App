# 🍽️ Recipe Explorer App

A React Native Expo app that fetches recipes from [TheMealDB API](https://www.themealdb.com/), featuring gestures, animations, modals, and multi-screen navigation.

## ✨ Features

### ✅ Instruction 1 - API + Progress Bar (15%)
- **Load Recipes Button**: Search for recipes by name
- **Progress Bar**: Animated progress indicator while fetching data
- **Smooth Animation**: Recipes fade in after loading

### ✅ Instruction 2 - Gesture Responder & Touchable (20%)
- **Custom Recipe Cards**: Built with PanResponder for swipe gestures
- **Swipe Interactions**:
  - Swipe **right** to add to favorites
  - Swipe **left** to dismiss
  - **Tap** to view full recipe details

### ✅ Instruction 3 - Modals & Notifications (20%)
- **Modal**: Full recipe details (ingredients, instructions) in a scrollable modal
- **Alerts**:
  - "Recipe saved!" when adding to favorites
  - "Are you sure you want to close?" when exiting recipe details
  - "Are you sure you want to remove?" when removing from favorites
  - Search confirmation dialog with default search term

### ✅ Instruction 4 - Animations (20%)
Uses **two main animated values**:
1. **Fade-in Animation** (`Animated.timing` on opacity) - Recipe list and modal fade in smoothly
2. **Swipe Animation** (`Animated.ValueXY`) - Recipe cards move with pan gestures and animate away

Additional animations:
- Progress bar width animation
- Scale animation on recipe like feedback
- Spring animations for card reset

### ✅ Instruction 5 - Navigation (25%)
- **3+ Screen Setup**:
  1. **Home Screen** - Recipe search, progress bar, animated recipe list
  2. **Recipe Details Modal** - Shows full recipe information with ingredients
  3. **Favorites Screen** - Saved recipes with removal option
- **Tab Navigation**: Bottom tab bar for Home and Favorites
- **Stack Navigation**: Each tab has its own stack

## 📁 Project Structure

```
recipe-Explorer-App/
├── App.js                    # Main app entry with navigation setup
├── app.json                  # Expo configuration
├── package.json              # Dependencies
├── api/
│   └── mealApi.js           # API calls to TheMealDB
├── components/
│   ├── RecipeCard.js        # Custom swipeable recipe card (PanResponder)
│   └── RecipeModal.js       # Recipe details modal
└── screens/
    ├── HomeScreen.js        # Main screen with search & list
    └── FavoritesScreen.js   # Favorites list screen
```

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** (v16+ recommended)
- **Expo CLI**: `npm install -g expo-cli`
- **Expo Go App** (on your phone) or an Android/iOS emulator

### Steps

1. **Navigate to project**:
   ```bash
   cd c:\Users\HP\.vscode\recipe-Explorer-App
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Optional**: If you want to use native modules, install Pods for iOS:
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Start the app**:
   ```bash
   npm start
   ```

5. **Run on device/emulator**:
   - **Web**: Press `w` in terminal
   - **Android**: Press `a` in terminal (requires Android emulator running)
   - **iOS**: Press `i` in terminal (requires macOS)
   - **Expo Go**: Scan the QR code with your phone's camera

## 📱 How to Use

### Home Screen
1. Tap **"🍽️ Load Recipes"** button
2. Enter a dish name (e.g., "chicken", "pasta", "pizza")
3. Watch the **progress bar** animate
4. Once loaded, recipes **fade in**
5. Each recipe card shows title, category, and image

### Recipe Card Interactions
- **Swipe Right** (>100px) → Add to favorites + alert
- **Swipe Left** (<-100px) → Dismiss card
- **Tap Recipe** → Opens detailed modal
- Cards smoothly animate back to center if partial swipe

### Recipe Details Modal
1. Tap a recipe card to open modal
2. View full instructions and ingredients list
3. Tap **"❤️ Add to Favorites"** button
4. Confirm with alert
5. Tap **"✕ Close"** to close (with confirmation)

### Favorites Screen
- View all saved recipes
- Tap to see details
- Swipe animations on load
- Remove recipes with confirmation alert

## 🎨 Tech Stack

| Component | Technology |
|-----------|-----------|
| UI Framework | React Native / Expo |
| Navigation | `@react-navigation/native` + Stack/Tab |
| Gestures | PanResponder (built-in React Native) |
| Animations | Animated API (React Native) |
| API | TheMealDB (free public API) |
| Notifications | Alert & Modal (React Native) |

## 🔧 UI Customization

### Colors
- Primary: `#FF6B6B` (red)
- Background: `#f5f5f5`
- Text: `#333`
- Accent: `#4CAF50` (green for progress bar)

Edit in:
- `App.js` - Tab bar colors
- `screens/HomeScreen.js` - Button colors
- `components/RecipeCard.js` - Card styling

### API
Currently uses: **TheMealDB Free API**

To change:
- Edit `api/mealApi.js` - Modify `API_BASE_URL` and fetch endpoints

## 🐛 Troubleshooting

### App won't start
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm start -- --clear
```

### API calls failing
- Ensure internet connection is active
- Check that TheMealDB API is accessible
- Try a different search term

### Gestures not working
- Ensure `GestureHandlerRootView` wraps the app (in `App.js`)
- Try scrolling horizontally on recipe cards

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation Docs](https://reactnavigation.org/docs/getting-started/)
- [React Native Animated API](https://reactnative.dev/docs/animated)
- [TheMealDB API Docs](https://www.themealdb.com/api.php)

## ✅ Rubric Coverage

| Requirement | Points | Implementation |
|-----------|--------|-----------------|
| API + Progress | 15% | fetch() + ActivityIndicator-style progress bar |
| Gestures | 20% | PanResponder on recipe cards with custom swipe logic |
| Modals & Alerts | 20% | Modal for details + 4+ Alert confirmations |
| Animations | 20% | Fade-in + Swipe (ValueXY) + more |
| Navigation | 25% | Tab navigator + 3+ screens with unique purposes |
| **Total** | **100%** | ✅ Complete |

---

**Enjoy building your Recipe Explorer! 👨‍🍳📱**
