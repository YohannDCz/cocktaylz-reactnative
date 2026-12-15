import type { SimplifiedCocktail } from '@/types/cocktail';
import { createContext, useContext, useMemo, useState, type PropsWithChildren } from 'react';

interface CocktailsContextValue {
  /** The cocktails currently loaded on the home screen. */
  cocktails: SimplifiedCocktail[];
  setCocktails: (cocktails: SimplifiedCocktail[]) => void;
}

const CocktailsContext = createContext<CocktailsContextValue | null>(null);

export function CocktailsProvider({ children }: PropsWithChildren) {
  const [cocktails, setCocktails] = useState<SimplifiedCocktail[]>([]);
  const value = useMemo(() => ({ cocktails, setCocktails }), [cocktails]);
  return <CocktailsContext.Provider value={value}>{children}</CocktailsContext.Provider>;
}

export function useCocktails(): CocktailsContextValue {
  const context = useContext(CocktailsContext);
  if (!context) {
    throw new Error('useCocktails must be used inside <CocktailsProvider>');
  }
  return context;
}
