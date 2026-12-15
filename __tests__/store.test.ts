import { makeStore } from '@/store';
import { clearSavedCocktails, toggleSavedCocktail } from '@/store/savedCocktailsSlice';
import { clearSelectedTags, toggleSelectedTag } from '@/store/selectedTagsSlice';
import { cocktail, virginMojito } from '@/test-utils/fixtures';

describe('savedCocktails slice', () => {
  it('toggles a cocktail in and out of favorites', () => {
    const store = makeStore();
    store.dispatch(toggleSavedCocktail(cocktail()));
    store.dispatch(toggleSavedCocktail(virginMojito));
    expect(store.getState().savedCocktails.savedCocktails.map((c) => c.id)).toEqual(['11007', '12345']);

    store.dispatch(toggleSavedCocktail(cocktail()));
    expect(store.getState().savedCocktails.savedCocktails).toEqual([virginMojito]);
  });

  it('clears favorites', () => {
    const store = makeStore({ savedCocktails: { savedCocktails: [cocktail()] } });
    store.dispatch(clearSavedCocktails());
    expect(store.getState().savedCocktails.savedCocktails).toEqual([]);
  });
});

describe('selectedTags slice', () => {
  it('toggles and clears tags', () => {
    const store = makeStore();
    store.dispatch(toggleSelectedTag('IBA'));
    store.dispatch(toggleSelectedTag('Mint'));
    store.dispatch(toggleSelectedTag('IBA'));
    expect(store.getState().selectedTags.selectedTags).toEqual(['Mint']);

    store.dispatch(clearSelectedTags());
    expect(store.getState().selectedTags.selectedTags).toEqual([]);
  });
});
