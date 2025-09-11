import { configureStore } from '@reduxjs/toolkit';
import savedCocktailsReducer from './savedCocktailsSlice';

export const store = configureStore({
  reducer: {
    savedCocktails: savedCocktailsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
