import { configureStore } from '@reduxjs/toolkit';
import savedCocktailsReducer from './savedCocktailsSlice';
import selectedTagsReducer from './selectedTags';

export const store = configureStore({
  reducer: {
    savedCocktails: savedCocktailsReducer,
    selectedTags: selectedTagsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
