import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

export const selectSavedCocktails = (state: RootState) => state.savedCocktails.savedCocktails;
export const selectSelectedTags = (state: RootState) => state.selectedTags.selectedTags;
export const selectIsSaved = (id: string) => (state: RootState) =>
  state.savedCocktails.savedCocktails.some((cocktail) => cocktail.id === id);
