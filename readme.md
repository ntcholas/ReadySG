// Check Version
npm -v
node -v

// Install React Native and Expo
npm install -g react-native-cli
npm install --global expo-cli

// Create ReadySG Project with JS template
npx create-expo-app ReadySG --template blank

// Run
cd ReadySG
npm run web
npm run android
npm run ios # need macOS to run

// Install to run
npx expo install react-dom react-native-web
npx expo install react-dom react-native-web @expo/metro-runtime
