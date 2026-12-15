import { combineReducers, configureStore } from '@reduxjs/toolkit';
import savedCocktailsReducer from './savedCocktailsSlice';
import selectedTagsReducer from './selectedTagsSlice';

const rootReducer = combineReducers({
  savedCocktails: savedCocktailsReducer,
  selectedTags: selectedTagsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

/** Builds a fresh store; tests use it with a preloaded state. */
export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({ reducer: rootReducer, preloadedState });
}

export const store = makeStore();

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore['dispatch'];
