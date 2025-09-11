import savedCocktailsReducer from '@/store/savedCocktailsSlice';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    savedCocktails: savedCocktailsReducer,
  },
});