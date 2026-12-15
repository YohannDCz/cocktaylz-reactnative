import type { Cocktail, SimplifiedCocktail } from '@/types/cocktail';

export function rawCocktail(overrides: Partial<Cocktail> = {}): Cocktail {
  return {
    idDrink: '11007',
    strDrink: 'Margarita',
    strTags: 'IBA, ContemporaryClassic',
    strCategory: 'Ordinary Drink',
    strAlcoholic: 'Alcoholic',
    strGlass: 'Cocktail glass',
    strInstructions: 'Rub the rim of the glass with the lime slice.',
    strDrinkThumb: 'https://example.com/margarita.jpg',
    strIngredient1: 'Tequila',
    strIngredient2: 'Triple sec',
    strIngredient3: 'Lime juice',
    strIngredient4: null,
    strMeasure1: '1 1/2 oz ',
    strMeasure2: '1/2 oz ',
    strMeasure3: null,
    ...overrides,
  };
}

export function cocktail(overrides: Partial<SimplifiedCocktail> = {}): SimplifiedCocktail {
  return {
    id: '11007',
    title: 'Margarita',
    category: 'Ordinary Drink',
    image: 'https://example.com/margarita.jpg',
    instructions: 'Shake with ice.',
    tags: ['IBA'],
    ingredients: [
      { name: 'Tequila', measure: '1 1/2 oz' },
      { name: 'Lime juice', measure: null },
    ],
    glass: 'Cocktail glass',
    alcoholic: true,
    ...overrides,
  };
}

export const virginMojito = cocktail({
  id: '12345',
  title: 'Virgin Mojito',
  category: 'Mocktail',
  instructions: 'Muddle mint leaves.',
  tags: [],
  ingredients: [{ name: 'Mint', measure: null }],
  glass: 'Highball glass',
  alcoholic: false,
});
