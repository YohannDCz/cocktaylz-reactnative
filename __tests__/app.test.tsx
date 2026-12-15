import { act, fireEvent, screen, waitFor } from '@testing-library/react-native';
import { router } from 'expo-router';
import { renderRouter } from 'expo-router/testing-library';

import { store } from '@/store';
import { clearSavedCocktails } from '@/store/savedCocktailsSlice';
import { clearSelectedTags } from '@/store/selectedTagsSlice';
import { rawCocktail } from '@/test-utils/fixtures';

// The first render lazily loads and transforms every route, which takes several seconds
// on a cold cache (slower CI runners go past Jest's 5 s default).
jest.setTimeout(30_000);

const drinks = [
  rawCocktail(),
  rawCocktail({
    idDrink: '2',
    strDrink: 'Virgin Mojito',
    strCategory: 'Mocktail',
    strAlcoholic: 'Non alcoholic',
    strTags: null,
    strIngredient1: 'Mint',
    strIngredient2: null,
    strIngredient3: null,
  }),
];

beforeEach(() => {
  // The app uses a module-level store, so reset it between tests.
  store.dispatch(clearSelectedTags());
  store.dispatch(clearSavedCocktails());
  let call = 0;
  global.fetch = jest.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve({ drinks: [drinks[call++ % drinks.length]] }) }),
  ) as unknown as typeof fetch;
});

describe('app', () => {
  it('loads cocktails, filters them by search and opens the detail screen', async () => {
    renderRouter('./app', { initialUrl: '/' });

    expect(await screen.findByText('Margarita')).toBeTruthy();
    expect(screen.getByText('Virgin Mojito')).toBeTruthy();

    fireEvent.changeText(screen.getByLabelText('Search cocktails'), 'mint');
    await waitFor(() => expect(screen.queryByText('Margarita')).toBeNull());
    expect(screen.getByText('Virgin Mojito')).toBeTruthy();

    fireEvent.press(screen.getByText('View details'));
    expect(await screen.findByText('Ingredients')).toBeTruthy();
  });

  it('filters the list from the filter modal', async () => {
    renderRouter('./app', { initialUrl: '/' });
    expect(await screen.findByText('Margarita')).toBeTruthy();

    fireEvent.press(screen.getByText('Filter'));
    expect(await screen.findByText('Categories')).toBeTruthy();
    fireEvent.press(screen.getByRole('checkbox', { name: 'Mocktail' }));
    expect(screen.getByText('Clear filters (1)')).toBeTruthy();

    act(() => router.back());
    expect(await screen.findByText('Filter (1)')).toBeTruthy();
    expect(screen.queryByText('Margarita')).toBeNull();
    expect(screen.getByText('Virgin Mojito')).toBeTruthy();
  });

  it('shows an error when cocktails cannot be loaded', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('offline'))) as unknown as typeof fetch;
    renderRouter('./app', { initialUrl: '/' });
    expect(await screen.findByText(/Could not load cocktails/)).toBeTruthy();
  });

  it('shows a message on the detail screen for an unknown cocktail', async () => {
    renderRouter('./app', { initialUrl: '/cocktail?id=nope' });
    expect(await screen.findByText('Cocktail not found')).toBeTruthy();
  });
});
