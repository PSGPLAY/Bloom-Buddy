# 🌱 BloomBuddy - Gamified Plant Growth Tracker

A mobile application that transforms plant care into an engaging, game-like experience. Track your plants, earn XP through care activities, use AI to identify plants, and build your personal plant collection!

## ✨ Features

### 🎮 Gamification
- **XP System**: Earn experience points by caring for your plants
  - Water plants: +10 XP
  - Fertilize plants: +15 XP
  - Add sunlight: +8 XP
  - Add new plant: +25 XP
- **Level Progression**: Advance through levels from "Seedling Starter" to "Nature's Champion"
- **Streak Tracking**: Build daily care streaks to stay motivated
- **Achievements**: Unlock badges for milestones and accomplishments

### 📸 AI Plant Identification
- Take photos of plants with your camera
- AI identifies plant species (using Plant.id API)
- Get personalized care recommendations
- Learn about watering, sunlight, and fertilizer needs

### 🌿 Plant Management
- Track multiple plants in your collection
- Custom nicknames for each plant
- Monitor care status (water, sunlight, fertilizer levels)
- Automatic decay system - plants need regular care!
- View detailed plant information and care history

### 👤 User Profile
- Create your plant parent profile
- Track your statistics:
  - Total plants
  - Current & longest streak
  - Total XP earned
  - Days active
- View and unlock achievements
- Edit your profile anytime

### 💡 Motivation & Tips
- Daily motivational quotes
- Expert plant care tips
- Learn best practices for plant health

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android development) or Xcode (for iOS)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd BloomBuddy
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - **Android**: Press `a` to open in Android emulator, or scan QR code with Expo Go app
   - **iOS**: Press `i` to open in iOS simulator, or scan QR code with Expo Go app
   - **Web**: Press `w` to open in web browser (limited functionality)

## 📱 How to Use

### First Time Setup
1. Open the app
2. Enter your name and description
3. Learn about the gamification features
4. Start adding plants!

### Adding a Plant
1. Tap the Camera tab or "Add Plant" button
2. Take a photo of your plant or choose from gallery
3. AI will identify the plant species
4. Review care recommendations
5. Plant is added to your collection with initial care levels

### Caring for Plants
1. Navigate to a plant's detail page
2. Tap care action buttons (Water, Fertilize, Sunlight)
3. Watch your XP increase!
4. Monitor care status bars
5. Keep plants healthy to maintain your streak

### Tracking Progress
1. Check your profile for statistics
2. View unlocked achievements
3. Monitor your level progression
4. Aim for higher streaks!

## 🎨 Color Scheme

The app uses a beautiful purple theme inspired by the UI design:
- Primary: `#8B7FD6` (Purple)
- Primary Light: `#C4B5FD` (Light Purple)
- Background: `#F5F3FF` (Very Light Purple)
- Water: `#42A5F5` (Blue)
- Sunlight: `#FFD54F` (Yellow)
- Fertilizer: `#66BB6A` (Green)

## 🔧 Configuration

### Plant.id API (Optional)
To enable real AI plant identification:

1. Sign up for a free API key at [https://plant.id](https://plant.id)
2. Open `src/services/PlantIdentificationService.ts`
3. Replace `YOUR_PLANT_ID_API_KEY_HERE` with your actual API key

**Note**: The app works without an API key using mock plant data for testing.

## 📂 Project Structure

```
BloomBuddy/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── CareStatusBar.tsx
│   │   ├── PlantCard.tsx
│   │   ├── ProgressBar.tsx
│   │   └── XPGainAnimation.tsx
│   ├── models/              # Data models
│   │   ├── Plant.ts
│   │   └── User.ts
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/             # App screens
│   │   ├── CameraScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── MotivationScreen.tsx
│   │   ├── OnboardingScreen.tsx
│   │   ├── PlantDetailScreen.tsx
│   │   ├── PlantListScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/            # Business logic
│   │   ├── GamificationService.ts
│   │   ├── PlantIdentificationService.ts
│   │   └── StorageService.ts
│   └── theme/               # Design system
│       ├── colors.ts
│       ├── spacing.ts
│       ├── typography.ts
│       └── index.ts
├── App.tsx                  # Main app entry
├── app.json                 # Expo configuration
├── babel.config.js          # Babel configuration
└── package.json             # Dependencies
```

## 🎯 Game Mechanics

### XP & Leveling
- Level = floor(sqrt(totalXP / 100)) + 1
- Each level requires exponentially more XP
- Level titles change at milestones (1, 5, 10, 15, 20, 25, 30, 40, 50)

### Plant Care Decay
Plants automatically lose care levels over time:
- Water: -15% per day
- Sunlight: -10% per day
- Fertilizer: -5% per day

Keep your plants healthy by caring for them regularly!

### Achievements
- **First Sprout**: Add your first plant
- **Growing Collection**: Add 5 plants
- **Plant Collector**: Add 10 plants
- **Hydration Station**: Water a plant for the first time
- **Week Warrior**: 7-day streak
- **Monthly Master**: 30-day streak
- **Bloom Buddy**: Reach level 10
- **Botanical Expert**: Reach level 25

## 🛠️ Technologies Used

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type-safe JavaScript
- **React Navigation** - Navigation library
- **AsyncStorage** - Local data persistence
- **Expo Camera** - Camera functionality
- **React Native Reanimated** - Smooth animations
- **Axios** - HTTP client for API calls

## 📝 Future Enhancements

- Push notifications for plant care reminders
- Social features (share plants with friends)
- Plant health diagnosis
- Weather-based care recommendations
- Plant growth timeline/photos
- Community plant database
- Dark mode support

## 🐛 Troubleshooting

### App won't start
- Clear cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Camera not working
- Check permissions in app settings
- Restart the app

### Data not persisting
- Check AsyncStorage permissions
- Try resetting data from Profile settings

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- Plant.id for AI plant identification
- Expo team for the amazing development platform
- React Native community for excellent libraries

---

**Happy Planting! 🌱**

Made with 💚 by the BloomBuddy team
