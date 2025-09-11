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
export interface CocktailsContextType {
  cocktails: SimplifiedCocktail[];
  setCocktails: (cocktails: SimplifiedCocktail[]) => void;
  selectedCocktail: SimplifiedCocktail | null;
  setSelectedCocktail: (cocktail: SimplifiedCocktail | null) => void;
}

export interface TagsContextType {
  tags: string[];
  setTags: (tags: string[]) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
}

export const CocktailsContext = createContext<CocktailsContextType | null>(null);
export const TagsContext = createContext<TagsContextType | null>(null);
export default function RootLayout() {
  const [selectedCocktail, setSelectedCocktail] = useState<SimplifiedCocktail | null>(null);
  const [cocktails, setCocktails] = useState<SimplifiedCocktail[]>([]);
  const colorScheme = useColorScheme();
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  return (
    <CocktailsContext.Provider value={{ cocktails, setCocktails, selectedCocktail, setSelectedCocktail }}>
      <TagsContext.Provider value={{ tags, setTags, selectedTags, setSelectedTags }}>
        <Provider store={store}>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="cocktail/cocktail" options={{ headerShown: false }} />
              <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Filter', headerShown: true, headerBackTitle: 'Back' }} />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </Provider>
      </TagsContext.Provider>
    </CocktailsContext.Provider>
  );
}
