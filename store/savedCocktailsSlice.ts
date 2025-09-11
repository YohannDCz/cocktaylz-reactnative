import { SimplifiedCocktail } from '@/types/cockatils';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SavedCocktailsState {
  savedCocktails: SimplifiedCocktail[];
}

const initialState: SavedCocktailsState = {
  savedCocktails: [],
};

const savedCocktailsSlice = createSlice({
  name: 'savedCocktails',
  initialState,
  reducers: {
    addSavedCocktail: (state, action: PayloadAction<SimplifiedCocktail>) => {
      const exists = state.savedCocktails.find(cocktail => cocktail.id === action.payload.id);
      if (!exists) {
        state.savedCocktails.push(action.payload);
      }
    },
    removeSavedCocktail: (state, action: PayloadAction<string>) => {
      state.savedCocktails = state.savedCocktails.filter(
        cocktail => cocktail.id !== action.payload
      );
    },
    clearSavedCocktails: (state) => {
      state.savedCocktails = [];
    },
  },
});

export const { addSavedCocktail, removeSavedCocktail, clearSavedCocktails } = savedCocktailsSlice.actions;
export default savedCocktailsSlice.reducer;
