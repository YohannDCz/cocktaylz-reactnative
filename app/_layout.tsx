import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { store } from '@/store/index';
import { SimplifiedCocktail } from "@/types/cockatils";
import { createContext, useState } from "react";
import { Provider } from 'react-redux';

export const unstable_settings = {
  anchor: '(tabs)',
};

export interface CocktailContextType {
  selectedCocktail: SimplifiedCocktail | null;
  setSelectedCocktail: (cocktail: SimplifiedCocktail | null) => void;
}

export const CocktailContext = createContext<CocktailContextType | null>(null);


export default function RootLayout() {
  const [selectedCocktail, setSelectedCocktail] = useState<SimplifiedCocktail | null>(null);
  const colorScheme = useColorScheme();

  return (
    <CocktailContext.Provider value={{ selectedCocktail, setSelectedCocktail }}>
      <Provider store={store}>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="cocktail/cocktail" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          </Stack>
          <StatusBar style="auto" />
        </ThemeProvider>
      </Provider>
    </CocktailContext.Provider>
  );
}
