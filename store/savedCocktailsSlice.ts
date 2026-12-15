import type { SimplifiedCocktail } from '@/types/cocktail';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SavedCocktailsState {
  savedCocktails: SimplifiedCocktail[];
}

const initialState: SavedCocktailsState = {
  savedCocktails: [],
};

const savedCocktailsSlice = createSlice({
  name: 'savedCocktails',
  initialState,
  reducers: {
    toggleSavedCocktail: (state, action: PayloadAction<SimplifiedCocktail>) => {
      const index = state.savedCocktails.findIndex((cocktail) => cocktail.id === action.payload.id);
      if (index === -1) {
        state.savedCocktails.push(action.payload);
      } else {
        state.savedCocktails.splice(index, 1);
      }
    },
    clearSavedCocktails: (state) => {
      state.savedCocktails = [];
    },
  },
});

export const { toggleSavedCocktail, clearSavedCocktails } = savedCocktailsSlice.actions;
export default savedCocktailsSlice.reducer;
