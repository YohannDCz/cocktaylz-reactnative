# Cocktaylz - React Native Cocktail App

A modern React Native application for discovering and managing cocktail recipes, built with Expo and featuring a clean, intuitive interface.

## Features

### 🍹 Core Features
- **Cocktail Discovery**: Browse random cocktails from TheCocktailDB API
- **Detailed View**: View complete cocktail information including ingredients, instructions, and glassware
- **Save Favorites**: Save cocktails to your personal collection
- **Smart Search**: Real-time search across cocktail names, categories, ingredients, and descriptions
- **Advanced Filtering**: Filter cocktails by categories, tags, ingredients, glass types, and alcohol content

### 🎨 UI/UX Features
- **Modern Design**: Clean card-based interface with shadows and rounded corners
- **Expandable Descriptions**: Tap "Show more" to expand cocktail descriptions
- **Interactive Tags**: Visual tag system with selection feedback
- **Parallax Scrolling**: Smooth scrolling experience in detail views
- **Modal Filters**: Full-screen modal for comprehensive filtering options

### 🏗️ Technical Features
- **Redux State Management**: Centralized state for saved cocktails and selected filters
- **Context API**: Efficient cocktail data sharing between screens
- **TypeScript**: Full type safety throughout the application
- **Responsive Layout**: Optimized for various screen sizes

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (File-based routing)
- **State Management**: Redux Toolkit + React Context
- **UI Components**: React Native Paper
- **Images**: Expo Image with blurhash placeholders
- **Language**: TypeScript
- **API**: TheCocktailDB REST API

## Project Structure

```
app/
├── (tabs)/          # Tab-based screens
│   ├── index.tsx    # Home screen with search and cocktail list
│   ├── saved.tsx    # Saved cocktails screen
│   └── _layout.tsx  # Tab navigation configuration
├── cocktail.tsx     # Cocktail detail screen
├── modal.tsx        # Filter modal screen
└── _layout.tsx      # Root navigation layout

components/
├── card.tsx                 # Cocktail card component
├── saved-button.tsx         # Save/unsave cocktail button
├── themed-tags.tsx          # Interactive tag system
├── themed-text.tsx          # Themed text components
├── descritpion.tsx          # Expandable description component
├── filter-button.tsx        # Filter modal trigger button
└── parallax-scroll-view.tsx # Parallax scrolling container

store/
├── index.ts                 # Redux store configuration
├── hooks.ts                 # Typed Redux hooks
├── savedCocktailsSlice.ts   # Saved cocktails state management
└── selectedTags.ts          # Filter tags state management

types/
└── cockatils.ts             # TypeScript interfaces for cocktail data
```

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cocktaylz-reactnative
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator**
   - Scan QR code with Expo Go app (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator

## API Integration

The app integrates with TheCocktailDB API:
- **Base URL**: `https://www.thecocktaildb.com/api/json/v1/1/`
- **Random Cocktail**: `random.php`
- **Search by Name**: `search.php?s={name}`

## Key Components

### CocktailCard
- Displays cocktail image, name, category, and tags
- Expandable description with "Show more" functionality
- Save/unsave toggle button
- Navigation to detail view

### FilterSystem
- Tag-based filtering across multiple cocktail properties
- Visual feedback for selected filters
- Combined with real-time search functionality

### SearchFunctionality
- Real-time filtering as user types
- Searches across: name, category, description, tags, ingredients, glass type
- Works in combination with tag filters

## State Management

### Redux Store
- **savedCocktails**: Manages user's saved cocktail collection
- **selectedTags**: Handles filter tag selections

### Context API
- **CocktailContext**: Shares selected cocktail data between screens

## Styling

- Consistent design system with themed components
- Material Design principles via React Native Paper
- Custom shadows and border radius for modern appearance
- Responsive layout patterns

## Performance Optimizations

- Image caching with Expo Image
- Blurhash placeholders for smooth image loading
- Efficient list rendering with FlatList
- Memoized filter operations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [TheCocktailDB](https://www.thecocktaildb.com/) for the cocktail data API
- [Expo](https://expo.dev/) for the development platform
- [React Native Paper](https://callstack.github.io/react-native-paper/) for UI components