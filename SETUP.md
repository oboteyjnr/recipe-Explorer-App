# ⚡ Quick Start Guide

## 🎯 Get Running in 5 Minutes

### Step 1: Install Dependencies
```bash
cd c:\Users\HP\.vscode\recipe-Explorer-App
npm install
```

**If you see warnings**, that's okay - the app will still run.

### Step 2: Start the App
```bash
npm start
```

You'll see a terminal output with:
```
Starting project at <path>...
Expo URL: exp://...
Local: exp://localhost:19000
```

### Step 3: Run on Your Device

Choose one:

#### 📱 **Option A: On Your Phone (Easiest)**
1. Download **Expo Go** app from App Store or Google Play
2. Open Expo Go
3. Scan the **QR code** shown in terminal
4. App loads automatically

#### 💻 **Option B: Web Browser**
Press `w` in terminal → Opens in web browser

#### 🤖 **Option C: Android Emulator**
1. Start Android emulator first
2. Press `a` in terminal
3. App builds and launches

#### 🍎 **Option C: iOS Simulator** (macOS only)
1. Press `i` in terminal
2. Simulator opens automatically

---

## 🧪 Testing the Features

### ✅ Test API + Progress Bar
1. On Home Screen, tap **"🍽️ Load Recipes"**
2. Enter "chicken" and tap Search
3. Watch the green **progress bar** animate
4. Recipes fade in after 1-2 seconds

### ✅ Test Gesture/Touchable
1. With recipes loaded, try:
   - **Swipe right** on a recipe card → See scale animation + "Recipe Saved!" alert
   - **Swipe left** on another card → Card dismisses
   - **Tap** on a recipe → Modal opens

### ✅ Test Modals & Alerts
1. **Tap a recipe** → Modal with full details appears
2. Tap **"❤️ Add to Favorites"** → Confirmation alert
3. Tap **"✕ Close"** → Warning alert

### ✅ Test Animations
1. Watch recipes **fade in** after loading
2. See recipe cards **scale** when you like them
3. Watch **progress bar** animate while loading

### ✅ Test Navigation
1. Tap **"Home"** tab (bottom left) → Home screen
2. Tap **"Favorites"** tab (bottom right) → Favorites screen
3. Tap a favorite recipe → Details modal

---

## 🆘 Troubleshooting

### "Cannot find module..."
```bash
npm install
npm start -- --clear
```

### "Network error fetching recipes"
- Check your internet connection
- TheMealDB API might be down (rare)
- Try a different search term

### "Gestures not working"
- Ensure you're tapping and dragging within the recipe card
- Try swiping horizontally on the card image

### "App crashes on launch"
```bash
# Nuclear option: Clear everything and start fresh
rm -rf node_modules
rm -rf .expo
npm install
npm start -- --clear
```

---

## 📝 Code Overview

### Key Files

**`App.js`** - Navigation setup
- Tab navigator (Home + Favorites)
- Stack navigator for each tab

**`screens/HomeScreen.js`** - Main screen
- Recipe search via fetch()
- Progress bar animation
- Recipe list with fade-in

**`components/RecipeCard.js`** - Swipeable card
- PanResponder for gestures
- Swipe left/right detection
- Scale animation on like

**`components/RecipeModal.js`** - Recipe details
- Modal with scrollable content
- Full ingredients list
- Add to favorites button

**`screens/FavoritesScreen.js`** - Saved recipes
- List of favorited recipes
- Remove from favorites
- Spring animation on load

**`api/mealApi.js`** - API helper
- fetchRecipes() - Search for recipes
- getRecipeDetails() - Get full recipe info

---

## 🎨 Customize

### Change Colors
Edit `App.js` line 20-25 (tab bar color)
Edit `screens/HomeScreen.js` line ~100 (button color FF6B6B)

### Change API
Edit `api/mealApi.js` line 1 (API_BASE_URL)

### Change App Name
Edit `app.json` line 2 (name property)

---

## 📚 Learn More

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Docs](https://docs.expo.dev/)
- [TheMealDB API](https://www.themealdb.com/api.php)

---

## ✨ That's it!

Your Recipe Explorer App is ready to impress. Go make it yours! 🚀
