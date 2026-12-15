import { render, type RenderOptions } from '@testing-library/react-native';
import type { ReactElement, ReactNode } from 'react';
import { PaperProvider } from 'react-native-paper';
import { Provider } from 'react-redux';

import { CocktailsProvider } from '@/contexts/cocktails-context';
import { makeStore, type AppStore, type RootState } from '@/store';

export function Providers({ store, children }: { store: AppStore; children: ReactNode }) {
  return (
    <Provider store={store}>
      <CocktailsProvider>
        <PaperProvider>{children}</PaperProvider>
      </CocktailsProvider>
    </Provider>
  );
}

/** Renders a component inside the app's Redux, cocktails and Paper providers. */
export function renderWithProviders(
  ui: ReactElement,
  { preloadedState, ...options }: { preloadedState?: Partial<RootState> } & RenderOptions = {},
) {
  const store = makeStore(preloadedState);
  return { store, ...render(<Providers store={store}>{ui}</Providers>, options) };
}
