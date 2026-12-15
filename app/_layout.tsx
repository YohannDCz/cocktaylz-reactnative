import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';
import { Provider } from 'react-redux';

import { CocktailsProvider } from '@/contexts/cocktails-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { store } from '@/store';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const isDark = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <CocktailsProvider>
        <PaperProvider theme={isDark ? MD3DarkTheme : MD3LightTheme}>
          <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
              <Stack.Screen name="cocktail" options={{ title: 'Details', headerBackTitle: 'Back' }} />
              <Stack.Screen
                name="modal"
                options={{ presentation: 'modal', title: 'Filter', headerBackTitle: 'Back' }}
              />
            </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </PaperProvider>
      </CocktailsProvider>
    </Provider>
  );
}
