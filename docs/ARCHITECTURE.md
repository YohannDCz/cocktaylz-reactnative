# Architecture Documentation

## Overview

Cocktaylz is a React Native application built with modern architecture patterns, focusing on maintainability, scalability, and performance.

## Architecture Patterns

### 1. Component-Based Architecture
- **Presentation Components**: UI-focused components without business logic
- **Container Components**: Data management and business logic
- **Custom Hooks**: Reusable state logic

### 2. State Management Pattern
- **Redux Toolkit**: Global state management
- **React Context**: Component-tree scoped state
- **Local State**: Component-specific state

### 3. Navigation Pattern
- **File-based Routing**: Expo Router for declarative navigation
- **Tab Navigation**: Bottom tabs for main sections
- **Stack Navigation**: Hierarchical screen flow

## Project Structure

```
cocktaylz-reactnative/
│
├── app/                     # Expo Router screens
│   ├── (tabs)/             # Tab-based screens
│   │   ├── index.tsx       # Home screen
│   │   ├── saved.tsx       # Saved cocktails
│   │   └── _layout.tsx     # Tab configuration
│   ├── cocktail.tsx        # Cocktail detail screen
│   ├── modal.tsx           # Filter modal
│   └── _layout.tsx         # Root layout
│
├── components/             # Reusable UI components
│   ├── card.tsx           # Cocktail card
│   ├── themed-text.tsx    # Text with theming
│   ├── themed-tags.tsx    # Interactive tags
│   └── ...
│
├── store/                 # Redux store
│   ├── index.ts          # Store configuration
│   ├── hooks.ts          # Typed hooks
│   └── slices/           # Feature slices
│
├── types/                # TypeScript definitions
│   └── cocktails.ts     # Data interfaces
│
├── hooks/                # Custom hooks
│   └── use-theme-color.ts
│
├── constants/            # App constants
│   └── Colors.ts
│
└── assets/              # Static assets
    ├── fonts/
    └── images/
```

## Data Flow

### 1. API Data Flow
```
TheCocktailDB API
    ↓
API Service Layer
    ↓
Data Transformation
    ↓
Redux Store / Context
    ↓
React Components
```

### 2. User Interaction Flow
```
User Interaction
    ↓
Component Handler
    ↓
Redux Action / Context Update
    ↓
State Update
    ↓
Component Re-render
```

## State Management

### Redux Store Structure
```typescript
{
  savedCocktails: {
    savedCocktails: SimplifiedCocktail[]
  },
  selectedTags: {
    selectedTags: string[]
  }
}
```

### Context Structure
```typescript
{
  selectedCocktail: SimplifiedCocktail | null,
  setSelectedCocktail: (cocktail: SimplifiedCocktail | null) => void
}
```

## Component Architecture

### Atomic Design Principles

#### Atoms
- `ThemedText` - Basic text component
- `IconButton` - Interactive icons
- `TextInput` - Form inputs

#### Molecules
- `ThemedTags` - Tag collection
- `SearchInput` - Search with icon
- `SavedButton` - Save toggle button

#### Organisms
- `CocktailCard` - Complete cocktail display
- `FilterModal` - Full filter interface
- `NavigationTabs` - Tab bar

#### Templates
- `ParallaxScrollView` - Scrolling layout
- `ModalLayout` - Modal presentation

#### Pages
- `HomeScreen` - Main cocktail list
- `CocktailDetail` - Individual cocktail
- `SavedScreen` - Favorites list

### Component Communication

```mermaid
graph TD
    A[Parent Component] --> B[Child Component]
    B --> C[Redux Store]
    C --> D[Other Components]
    A --> E[Context Provider]
    E --> F[Nested Components]
```

## Navigation Architecture

### Route Structure
```
/
├── (tabs)/
│   ├── /               # Home screen
│   └── /saved          # Saved cocktails
├── /cocktail           # Cocktail detail
└── /modal              # Filter modal
```

### Navigation Flow
```typescript
// File: app/_layout.tsx
<Stack>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
  <Stack.Screen name="cocktail" options={{ title: 'Details' }} />
  <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
</Stack>

// File: app/(tabs)/_layout.tsx
<Tabs>
  <Tabs.Screen name="index" options={{ title: 'Home' }} />
  <Tabs.Screen name="saved" options={{ title: 'Saved' }} />
</Tabs>
```

## Performance Considerations

### 1. List Optimization
```typescript
// Using FlatList for large datasets
<FlatList
  data={cocktails}
  renderItem={renderCocktailCard}
  keyExtractor={(item) => item.id}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  windowSize={10}
/>
```

### 2. Image Optimization
```typescript
// Using Expo Image with caching
<Image
  source={cocktail.image}
  placeholder={{ blurhash }}
  contentFit="cover"
  cachePolicy="memory-disk"
/>
```

### 3. State Optimization
```typescript
// Memoized selectors
const selectFilteredCocktails = useMemo(() => 
  cocktails.filter(cocktail => /* filter logic */),
  [cocktails, searchTerm, selectedTags]
);
```

## Error Handling

### Error Boundaries
```typescript
class CocktailErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log('Cocktail error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    return this.props.children;
  }
}
```

### API Error Handling
```typescript
const handleApiError = (error: Error) => {
  if (error.message.includes('Network')) {
    // Handle network errors
    showNetworkErrorToast();
  } else if (error.message.includes('404')) {
    // Handle not found errors
    showNotFoundError();
  } else {
    // Handle generic errors
    showGenericError();
  }
};
```

## Security Considerations

### 1. API Security
- HTTPS-only API calls
- No sensitive data in client-side storage
- Input validation and sanitization

### 2. Data Validation
```typescript
const validateCocktailData = (data: unknown): data is CocktailsResponse => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'drinks' in data &&
    Array.isArray(data.drinks)
  );
};
```

## Testing Strategy

### Unit Testing
- Component rendering tests
- Hook behavior tests
- Utility function tests

### Integration Testing
- API integration tests
- Navigation flow tests
- State management tests

### E2E Testing
- User journey tests
- Performance tests
- Accessibility tests

## Deployment Architecture

### Build Process
```bash
# Development build
npx expo start

# Production build
eas build --platform all

# Release
eas submit --platform all
```

### Environment Configuration
```typescript
const config = {
  development: {
    apiUrl: 'https://www.thecocktaildb.com/api/json/v1/1/',
    debug: true,
  },
  production: {
    apiUrl: 'https://www.thecocktaildb.com/api/json/v1/1/',
    debug: false,
  },
};
```

## Future Architecture Enhancements

### 1. Offline Support
- Implement Redux Persist
- Add offline data caching
- Sync mechanism for online/offline

### 2. Micro-frontend Architecture
- Separate feature modules
- Dynamic loading
- Independent deployments

### 3. Performance Monitoring
- Add performance metrics
- Error tracking
- User analytics

## Dependencies Architecture

### Core Dependencies
- **React Native**: Mobile framework
- **Expo**: Development platform
- **TypeScript**: Type safety

### State Management
- **Redux Toolkit**: Global state
- **React Context**: Local state

### Navigation
- **Expo Router**: File-based routing

### UI Components
- **React Native Paper**: Material Design
- **Expo Image**: Optimized images

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **TypeScript**: Type checking
