# Homio App 🏠

Homio is a modern mobile platform built with **Expo & React Native** designed for on-demand home services. Connecting users with trusted professionals — from plumbers and electricians to house cleaners, AC technicians, and more — Homio brings a seamless and elegant user experience to the service economy in Indonesia!

![Homio Banner](https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80) 

---

## ✨ Features

- **Beautiful Floating Navigation:** A custom-built animated tab bar utilizing `react-native-reanimated` with spring physics and scale transitions.
- **Dynamic Theming:** Seamless support for Light and Dark modes (`useColorScheme`), with an exquisite curated color palette.
- **Micro-Animations:** Fluid layout and enter animations across components using `react-native-reanimated`.
- **Skeleton Loaders:** Engaging shimmer-effect loaders for robust data-fetching transitions.
- **Rich Interface:** Professionally designed UI leveraging `expo-image` for high-performance image caching and `Feather` vector icons.
- **Mock Service API Setup:** Fully-featured mock services (`getProviders`, `searchProviders`, `getBookings`, etc.) to get you started smoothly before integrating a real backend.

---

## 🛠️ Tech Stack

Homio is built with some of the best modern mobile tools available in the ecosystem:

- **Library & Framwork:** React Native / Expo Router (Expo SDK ~54)
- **Language:** TypeScript 
- **Navigation:** Expo Router (File-based routing)
- **Animations:** React Native Reanimated (v4)
- **Styling:** Custom Vanilla styles with dynamic theme hooks/constants (Strictly typed theme configs instead of unmaintainable stylesheets)
- **Icons & Assets:** `@expo/vector-icons`, Expo Fonts (`Plus Jakarta Sans`), and Expo Image

---

## 🚀 Getting Started

To get the app running locally on your machine, follow these easy steps:

### 1. Prerequisites
Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (Use an LTS version)
- [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)
- Expo Go app on your physical iOS/Android device, or an iOS Simulator/Android Emulator configured on your computer.

### 2. Installation
Clone the repository, then install dependencies:
```bash
# Clone repository
git clone https://your-repo-link.com/homio.git

# Navigate to directory
cd homio

# Install packages
npm install
```

### 3. Running the App
Start the Expo development server:
```bash
npx expo start
```
- **To test on a physical device:** Open the Expo Go app and scan the generated QR code in your terminal.
- **To test on an emulator:** Press `i` to open iOS simulator or `a` to open Android emulator.

---

## 📂 Project Structure

```bash
Homio/
├── app/                  # Expo Router file-based navigation screens
│   ├── (tabs)/           # Main tab screens (Home, Explore, Orders, Chat, Profile)
│   ├── _layout.tsx       # Root layout configuration
│   └── login.tsx         # Authentication screen
├── components/           # Reusable UI components
│   ├── ui/               # Lower-level design system (Buttons, Inputs, Skeletons)
│   └── ...               # Domain specific components (ProviderCard, PromoCard)
├── constants/            # Theme, Colors, Typography, and Layout variables
├── hooks/                # Custom React Hooks (e.g. useColorScheme)
├── services/             # Mock API interfaces and types definitions
└── assets/               # Local fonts, splash screens, and icons
```

---

## 🎨 Design System

Homio uses a strict and modern design system based on `Plus Jakarta Sans` typography. Components fetch colors derived from the `Colors` object residing in `constants/theme.ts`.

---

<div align="center">
  <br />
  <p>Built with ❤️ using Expo & React Native Reanimated</p>
</div>
