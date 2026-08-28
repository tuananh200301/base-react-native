# React Native Base 🚀

Welcome to **React Native Base**! This is a base project built with [Expo](https://expo.dev) to help you quickly bootstrap a new application, pre-configured with the most popular modern tools and libraries.

## 🛠 Technologies Used

- **[Expo SDK 57](https://docs.expo.dev/versions/v57.0.0/)**: The most powerful framework for React Native.
- **[React Native 0.86](https://reactnative.dev/)**: Core framework for building cross-platform applications.
- **[Expo Router](https://docs.expo.dev/router/introduction/)**: A powerful and flexible file-based routing system.
- **[Reanimated 4](https://docs.swmansion.com/react-native-reanimated/)**: Smooth and high-performance animations library.
- **TypeScript**: Provides static typing for robust and maintainable code.

## 📁 Project Structure

The project is neatly organized within the `src` directory:

```text
ReactNativeBase/
├── assets/          # Contains static assets like images, fonts, icons, etc.
├── scripts/         # Scripts for automation or setup tasks
├── src/             # Main source code directory
│   ├── app/         # Screens based on Expo Router's file-based routing
│   ├── components/  # Reusable UI components (e.g., Button, Input, etc.)
│   ├── constants/   # App-wide constants (e.g., Colors, Typography, Configs, etc.)
│   ├── hooks/       # Custom React hooks (e.g., useTheme, useAuth, etc.)
│   └── global.css   # Global styles for the project
├── app.json         # Expo project configuration (App name, icon, splash screen, plugins, etc.)
└── package.json     # Project dependencies and executable scripts
```

## 🚀 Installation & Setup

### 1. System Requirements
- Ensure you have [Node.js](https://nodejs.org/) installed (latest LTS version recommended).
- Have an iOS/Android emulator set up on your machine, or install the **Expo Go** app on your physical device.

### 2. Install Dependencies

Open a terminal at the root of the project and run:

```bash
npm install
```

### 3. Start the App

Once dependencies are installed, start the development server (Metro Bundler) by running:

```bash
npx expo start
```
*(You can also use `npm start`)*

This command will start the Metro Bundler. From the terminal, you can:
- Press `a` to open the app on an **Android Emulator** (Requires Android Studio & a virtual device).
- Press `i` to open the app on an **iOS Simulator** (Requires macOS with Xcode).
- Press `w` to open the app in a **Web Browser**.
- Press `r` to reload the app.
- Press `m` to toggle the developer menu.
- Scan the QR code using the **Expo Go** app on your physical device.

## 💡 Other Useful Commands

You can quickly run pre-configured commands from `package.json`:

- **Run directly on Android Emulator:**
  ```bash
  npm run android
  ```
- **Run directly on iOS Simulator:**
  ```bash
  npm run ios
  ```
- **Run on Web:**
  ```bash
  npm run web
  ```
- **Code Linting:**
  ```bash
  npm run lint
  ```

## 🤝 Contributing
If you have ideas to improve this base project, feel free to create a **Pull Request** or open an **Issue** on the repository. All contributions are highly appreciated!
