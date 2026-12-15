import { fireEvent, screen } from '@testing-library/react-native';

import SavedButton from '@/components/saved-button';
import ThemedTags from '@/components/themed-tags';
import { cocktail } from '@/test-utils/fixtures';
import { renderWithProviders } from '@/test-utils/render';

describe('SavedButton', () => {
  it('saves and unsaves a cocktail from the icon button', async () => {
    const { store } = renderWithProviders(<SavedButton cocktail={cocktail()} />);

    fireEvent.press(screen.getByLabelText('Save Margarita'));
    expect(store.getState().savedCocktails.savedCocktails).toHaveLength(1);

    fireEvent.press(screen.getByLabelText('Remove Margarita from favorites'));
    expect(store.getState().savedCocktails.savedCocktails).toHaveLength(0);
  });

  it('shows the saved state in the text variant', async () => {
    renderWithProviders(<SavedButton cocktail={cocktail()} variant="text" />, {
      preloadedState: { savedCocktails: { savedCocktails: [cocktail()] } },
    });
    expect(screen.getByText('✅ Saved')).toBeTruthy();
  });
});

describe('ThemedTags', () => {
  it('renders nothing for an empty list', async () => {
    renderWithProviders(<ThemedTags tags={[]} />);
    expect(screen.queryByText(/./)).toBeNull();
  });

  it('toggles filters when selectable', async () => {
    const { store } = renderWithProviders(<ThemedTags tags={['IBA', 'Sour']} selectable />);

    fireEvent.press(screen.getByText('Sour'));
    expect(store.getState().selectedTags.selectedTags).toEqual(['Sour']);
    expect(screen.getByRole('checkbox', { name: 'Sour' })).toBeChecked();

    fireEvent.press(screen.getByText('Sour'));
    expect(store.getState().selectedTags.selectedTags).toEqual([]);
  });

  it('does not react to presses when read-only', async () => {
    const { store } = renderWithProviders(<ThemedTags tags={['IBA']} />);
    expect(screen.queryByRole('checkbox')).toBeNull();
    fireEvent.press(screen.getByText('IBA'));
    expect(store.getState().selectedTags.selectedTags).toEqual([]);
  });
});
